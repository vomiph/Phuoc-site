# Võ Minh Phước – personal site with quantum chatbox

## Run locally
    python -m venv venv && source venv/bin/activate     # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env                                  # then put your ANTHROPIC_API_KEY in .env
    python app.py                                         # open http://localhost:5000

## Where to edit
- Content (name, bio, education, achievements, links): `static/index.html`
- Colors, fonts, layout: `static/style.css` (variables at the top)
- Hero animation: `static/wave.js`
- Chat behavior and starter questions: `static/chat.js`
- Chatbot rules (topics, length, language), model, rate limit: `app.py`

## Deploy
Use any host that runs Python (Render, Railway, Fly.io, a VPS):
    pip install gunicorn && gunicorn app:app
Set ANTHROPIC_API_KEY as an environment variable on the host. Never put the key in the frontend.
