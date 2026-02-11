import os
os.environ["STREAMLIT_WATCHER_TYPE"] = "none"
os.environ["STREAMLIT_SERVER_FILE_WATCHER_TYPE"] = "none"

import json, requests
import streamlit as st
from dotenv import load_dotenv
from pinecone import Pinecone
from sentence_transformers import SentenceTransformer

load_dotenv()

# --- Embeddings model (MUST match your upsert model) ---
MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
embedder = SentenceTransformer(MODEL_NAME)

# --- Pinecone ---
pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
index = pc.Index(os.getenv("PINECONE_INDEX"))

# Pinecone UI shows namespace "__default__"
# If env var is not set, default to "__default__"
NAMESPACE = os.getenv("PINECONE_NAMESPACE", "__default__")

# --- Ollama ---
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5:7b-instruct")

def embed_query(q: str):
    v = embedder.encode([q], normalize_embeddings=True)[0]
    return v.tolist()

def pinecone_search(query: str, top_k: int = 20):
    qvec = embed_query(query)

    # IMPORTANT: query the same namespace you used during upsert
    res = index.query(
        vector=qvec,
        top_k=top_k,
        include_metadata=True,
        namespace=NAMESPACE
    )

    out = []
    for m in (res.matches or []):
        md = m.metadata or {}
        out.append({
            "associate_id": md.get("associate_id"),
            "fullname": md.get("fullname") or md.get("name") or "",
            "skills": md.get("skills", ""),
            "score": float(m.score),
        })
    return out

def ollama_rerank_and_explain(query: str, candidates: list, top_n: int = 5):
    prompt = f"""
Return STRICT JSON only. No markdown. No backticks. No extra text.

Project requirement:
{query}

Candidates (JSON):
{json.dumps(candidates, ensure_ascii=False)}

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
        "options": {"temperature": 0.2}
    }

    r = requests.post(f"{OLLAMA_URL}/api/chat", json=payload, timeout=180)
    r.raise_for_status()
    content = (r.json().get("message", {}).get("content", "") or "").strip()

    # Extract JSON block safely
    start = content.find("{")
    end = content.rfind("}")
    if start == -1 or end == -1 or end <= start:
        raise ValueError(f"Ollama did not return JSON. Raw:\n{content}")

    return json.loads(content[start:end+1])

# ---------------- UI ----------------
st.set_page_config(page_title="Bench Recommender", layout="wide")
st.title("Bench Recommender (Pinecone + Ollama)")

# Debug in sidebar (helps confirm you're querying the right place)
st.sidebar.write("Index:", os.getenv("PINECONE_INDEX"))
st.sidebar.write("Namespace:", NAMESPACE)
st.sidebar.write("Embed model:", MODEL_NAME)
st.sidebar.write("Ollama model:", OLLAMA_MODEL)

query = st.text_area("Project requirements / role description", height=120)
top_k = st.slider("Retrieve top K", 10, 50, 20)
top_n = st.slider("Final top N", 3, 10, 5)

if st.button("Recommend"):
    if not query.strip():
        st.warning("Enter a requirement first.")
        st.stop()

    with st.spinner("Searching Pinecone..."):
        candidates = pinecone_search(query, top_k=top_k)

    st.subheader("Retrieved (Pinecone)")
    st.dataframe(candidates, use_container_width=True)

    # HARD STOP: prevent hallucinations if retrieval is empty
    if not candidates:
        st.error(
            "Pinecone returned 0 matches. This is almost always a namespace mismatch "
            "(your UI shows '__default__'), or an embedding-model mismatch."
        )
        st.stop()

    with st.spinner("Re-ranking + explaining (Ollama)..."):
        ranked = ollama_rerank_and_explain(query, candidates, top_n=min(top_n, len(candidates)))

    st.subheader("Final recommendations")
    for i, c in enumerate(ranked["ranked"], start=1):
        st.markdown(f"### #{i} — {c['fullname']} (ID: {c['associate_id']}) | Fit: {c['fit_score_0_to_10']}/10")
        st.write("Why fit:", c["why_fit"])
        st.write("Gaps:", c["gaps"])
        if c["tie_breaker_vs_next"]:
            st.info("Tie-breaker vs next: " + c["tie_breaker_vs_next"])
