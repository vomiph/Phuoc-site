"""Backend: serves the static site and proxies chat questions to Claude.
Run:  python app.py   ->  http://localhost:5000
"""
import os, re, time
from collections import defaultdict, deque

import anthropic
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory

load_dotenv()

app = Flask(__name__, static_folder="static", static_url_path="/static")
client = anthropic.Anthropic()  # reads ANTHROPIC_API_KEY from the environment

MODEL = os.getenv("CLAUDE_MODEL", "claude-sonnet-5-5")
ENABLE_SEARCH = os.getenv("ENABLE_WEB_SEARCH", "0") == "1"
NEWS_RE = re.compile(r"news|latest|recent|202\d|today|this (week|month|year)|mới nhất|tin tức", re.I)

SYSTEM_PROMPT = (
    "You are the quantum Q&A assistant on Võ Minh Phước's personal website. "
    "Answer only questions about quantum physics, quantum computing, quantum chemistry, "
    "quantum technology and quantum-related news or research. If asked about something "
    "unrelated, politely say you can only help with quantum topics. "
    "Reply in the language the visitor writes in. Keep answers clear and under 180 words, "
    "avoid markdown symbols, use short paragraphs, and explain jargon briefly. "
    "For news or recent developments, say when your information may be out of date."
)

MAX_MESSAGES = 12      # conversation turns kept
MAX_CHARS = 500        # per visitor message
RATE_LIMIT = 10        # requests ...
RATE_WINDOW = 60       # ... per this many seconds, per IP
_hits = defaultdict(deque)


def rate_limited(ip: str) -> bool:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


def clean_messages(raw):
    """Validate the history sent by the browser."""
    if not isinstance(raw, list) or not raw:
        return None
    msgs = []
    for m in raw[-MAX_MESSAGES:]:
        if not isinstance(m, dict) or m.get("role") not in ("user", "assistant"):
            return None
        text = str(m.get("content", "")).strip()[:MAX_CHARS * 4 if m["role"] == "assistant" else MAX_CHARS]
        if not text:
            return None
        msgs.append({"role": m["role"], "content": text})
    while msgs and msgs[0]["role"] != "user":   # API requires first turn = user
        msgs.pop(0)
    return msgs if msgs and msgs[-1]["role"] == "user" else None


@app.get("/")
def index():
    return send_from_directory("static", "index.html")


@app.post("/api/chat")
def chat():
    ip = request.headers.get("X-Forwarded-For", request.remote_addr or "?").split(",")[0].strip()
    if rate_limited(ip):
        return jsonify(error="rate_limited"), 429

    msgs = clean_messages((request.get_json(silent=True) or {}).get("messages"))
    if not msgs:
        return jsonify(error="bad_request"), 400

    kwargs = dict(model=MODEL, max_tokens=700, system=SYSTEM_PROMPT, messages=msgs)
    if ENABLE_SEARCH and NEWS_RE.search(msgs[-1]["content"]):
        kwargs["tools"] = [{"type": "web_search_20250305", "name": "web_search", "max_uses": 3}]

    try:
        resp = client.messages.create(**kwargs)
    except anthropic.RateLimitError:
        return jsonify(error="rate_limited"), 429
    except anthropic.APIError as e:
        app.logger.error("Anthropic API error: %s", e)
        return jsonify(error="upstream"), 502

    text = "".join(b.text for b in resp.content if b.type == "text").strip()
    sources, seen = [], set()
    for b in resp.content:                      # collect web-search citations
        for c in (getattr(b, "citations", None) or []):
            url = getattr(c, "url", None)
            if url and url not in seen and url.startswith("https://"):
                seen.add(url)
                sources.append({"url": url, "title": getattr(c, "title", None) or url})
    return jsonify(text=text or "…", sources=sources[:4])


if __name__ == "__main__":
    app.run(debug=True, port=5000)
