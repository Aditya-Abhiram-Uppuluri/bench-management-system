"""
FastAPI server for Bench Recommendations.

Exposes the same Pinecone → Ollama pipeline as the Streamlit app,
as a JSON API that any frontend can call.

Start:
    uvicorn api:app --host 0.0.0.0 --port 8000 --reload

POST /api/recommend
  Body: { "project_description": "...", "top_n": 5 }
  Returns: { "ranked": [ ... ] }
"""

import os, json, requests
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pinecone import Pinecone
from sentence_transformers import SentenceTransformer

load_dotenv()

# ── Globals (loaded once at startup) ──────────────────────────────
embedder: SentenceTransformer | None = None
pinecone_index = None

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
NAMESPACE = os.getenv("PINECONE_NAMESPACE", "__default__")
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5:7b-instruct")


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Load heavy models once when the server starts."""
    global embedder, pinecone_index

    print(f"Loading embedding model: {MODEL_NAME} ...")
    embedder = SentenceTransformer(MODEL_NAME)

    print(f"Connecting to Pinecone index: {os.getenv('PINECONE_INDEX')} ...")
    pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
    pinecone_index = pc.Index(os.getenv("PINECONE_INDEX"))

    print(f"Ollama: {OLLAMA_URL} / {OLLAMA_MODEL}")
    print(f"Namespace: {NAMESPACE}")
    print("✓ Ready")
    yield
    # Shutdown – nothing to clean up


app = FastAPI(
    title="Bench Recommendations API",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow the Next.js frontend (and any other origin during dev) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # tighten in production
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request / Response schemas ────────────────────────────────────
class RecommendRequest(BaseModel):
    project_description: str = Field(
        ..., min_length=1, description="Project requirements or role description"
    )
    top_n: int = Field(
        default=5, ge=1, le=20, description="Number of top recommendations to return"
    )

    model_config = {
        "json_schema_extra": {
            "examples": [
                {
                    "project_description": "Need a React and Node.js developer for a fintech project",
                    "top_n": 5
                }
            ]
        }
    }


class Candidate(BaseModel):
    associate_id: int | str | None = None
    fullname: str = ""
    fit_score_0_to_10: float = 0
    why_fit: list[str] = []
    gaps: list[str] = []
    tie_breaker_vs_next: str = ""


class RecommendResponse(BaseModel):
    ranked: list[Candidate]


# ── Core logic (same as app.py) ───────────────────────────────────
def _embed(text: str) -> list[float]:
    vec = embedder.encode([text], normalize_embeddings=True)[0]
    return vec.tolist()


def _pinecone_search(query: str, top_k: int = 20) -> list[dict]:
    qvec = _embed(query)
    res = pinecone_index.query(
        vector=qvec,
        top_k=top_k,
        include_metadata=True,
        namespace=NAMESPACE,
    )
    candidates = []
    for m in res.matches or []:
        md = m.metadata or {}
        candidates.append({
            "associate_id": md.get("associate_id"),
            "fullname": md.get("fullname") or md.get("name") or "",
            "skills": md.get("skills", ""),
            "score": float(m.score),
        })
    return candidates


def _ollama_rerank(query: str, candidates: list[dict], top_n: int) -> dict:
    prompt = f"""
You are an enterprise staffing recommender.

Task:
- Rank candidates for the project requirement.
- Give tie-breaker explanations when skills look similar.
Rules:
- Use ONLY the provided candidate data.
- Do NOT invent experience, years, or projects.
- Prefer candidates who match more specific requirements.

Project requirement:
{query}

Candidates (JSON):
{json.dumps(candidates, ensure_ascii=False)}

Return STRICT JSON only. No markdown. No backticks. No extra text.
Return JSON exactly in this schema:
{{
  "ranked": [
    {{
      "associate_id": <number>,
      "fullname": "<string>",
      "fit_score_0_to_10": <number>,
      "why_fit": ["...","..."],
      "gaps": ["..."],
      "tie_breaker_vs_next": "<short explanation comparing with the next ranked person>"
    }}
  ]
}}

Rank exactly {top_n} candidates.
For the last candidate, tie_breaker_vs_next must be "".
"""

    payload = {
        "model": OLLAMA_MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "stream": False,
        "options": {"temperature": 0.2},
    }

    r = requests.post(f"{OLLAMA_URL}/api/chat", json=payload, timeout=180)
    r.raise_for_status()
    content = (r.json().get("message", {}).get("content", "") or "").strip()

    # Extract the JSON object safely
    start = content.find("{")
    end = content.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError(f"Ollama did not return valid JSON.\nRaw output:\n{content}")

    return json.loads(content[start : end + 1])


# ── Endpoint ──────────────────────────────────────────────────────
@app.post("/api/recommend", response_model=RecommendResponse)
async def recommend(body: RecommendRequest):
    """
    1. Embed the project description
    2. Retrieve top-K candidates from Pinecone
    3. Re-rank + explain via Ollama LLM
    4. Return the top-N ranked candidates
    """
    # Step 1+2: vector search
    top_k = max(body.top_n * 4, 20)  # retrieve 4× to give the LLM enough context
    candidates = _pinecone_search(body.project_description, top_k=top_k)

    if not candidates:
        raise HTTPException(
            status_code=404,
            detail="Pinecone returned 0 matches. Check namespace or embedding-model mismatch.",
        )

    # Step 3: LLM re-rank
    try:
        result = _ollama_rerank(
            body.project_description,
            candidates,
            top_n=min(body.top_n, len(candidates)),
        )
    except (json.JSONDecodeError, ValueError) as exc:
        raise HTTPException(status_code=502, detail=f"Ollama re-ranking failed: {exc}")

    return result


# ── Health check ──────────────────────────────────────────────────
@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "embedding_model": MODEL_NAME,
        "ollama_model": OLLAMA_MODEL,
        "pinecone_index": os.getenv("PINECONE_INDEX"),
        "namespace": NAMESPACE,
    }
