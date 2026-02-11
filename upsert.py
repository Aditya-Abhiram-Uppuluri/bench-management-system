import os, requests, json
import streamlit as st
from dotenv import load_dotenv
from pinecone import Pinecone
from sentence_transformers import SentenceTransformer

os.environ["STREAMLIT_WATCHER_TYPE"] = "none"

load_dotenv()

# --- Embeddings (same as upsert) ---
MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
embedder = SentenceTransformer(MODEL_NAME)

# --- Pinecone ---
pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
index = pc.Index(os.getenv("PINECONE_INDEX"))
NAMESPACE = os.getenv("PINECONE_NAMESPACE", "users")

# --- Ollama ---
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "qwen2.5:7b-instruct")

def embed_query(q: str):
    v = embedder.encode([q], convert_to_numpy=True, normalize_embeddings=True)[0]
    return v.tolist()

def pinecone_search(query: str, top_k: int = 20):
    qvec = embed_query(query)
    res = index.query(
        vector=qvec,
        top_k=top_k,
        include_metadata=True,
        namespace=NAMESPACE
    )
    candidates = []
    for m in res.matches:
        md = m.metadata or {}
        candidates.append({
            "associate_id": md.get("associate_id"),
            "fullname": md.get("fullname", ""),
            "skills": md.get("skills", ""),
            "score": float(m.score),
        })
    return candidates

def ollama_rerank_and_explain(query: str, candidates: list, top_n: int = 5):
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

Return STRICT JSON only in this schema:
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
For the last candidate, tie_breaker_vs_next should be "".
"""

    payload = {
        "model": OLLAMA_MODEL,
        "messages": [{"role": "user", "content": prompt}],
        "stream": False
    }
    r = requests.post(f"{OLLAMA_URL}/api/chat", json=payload, timeout=120)
    r.raise_for_status()
    content = r.json()["message"]["content"]
    return json.loads(content)

# ---------------- UI ----------------
st.set_page_config(page_title="ENS Bench Recommender", layout="wide")
st.title("ENS Bench Recommender (Pinecone + Local LLM explanations)")

query = st.text_area("Project requirements / role description", height=120)
col1, col2, col3 = st.columns(3)
top_k = col1.slider("Retrieve top K from Pinecone", 10, 50, 20)
top_n = col2.slider("Show top N final recommendations", 3, 10, 5)
use_llm = col3.checkbox("Use LLM to re-rank + explain", value=True)

if st.button("Recommend"):
    if not query.strip():
        st.warning("Enter a requirement first.")
        st.stop()

    with st.spinner("Retrieving candidates from Pinecone..."):
        candidates = pinecone_search(query, top_k=top_k)

    st.subheader("Retrieved candidates (from Pinecone)")
    st.dataframe(candidates, use_container_width=True)

    if use_llm:
        with st.spinner("Re-ranking + generating explanations (Ollama)..."):
            ranked = ollama_rerank_and_explain(query, candidates, top_n=top_n)

        st.subheader("Final ranked recommendations")
        for i, c in enumerate(ranked["ranked"], start=1):
            st.markdown(f"### #{i} — {c['fullname']} (ID: {c['associate_id']})  | Fit: {c['fit_score_0_to_10']}/10")
            st.write("**Why fit:**", c["why_fit"])
            st.write("**Gaps:**", c["gaps"])
            if c["tie_breaker_vs_next"]:
                st.info(f"**Tie-breaker vs next:** {c['tie_breaker_vs_next']}")
    else:
        st.subheader("Top candidates (Pinecone similarity only)")
        st.dataframe(candidates[:top_n], use_container_width=True)
