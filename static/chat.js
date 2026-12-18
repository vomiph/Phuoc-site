/* Chatbox: sends the conversation to POST /api/chat (see app.py). */
(function () {
  var log = document.getElementById('log'), q = document.getElementById('q'),
      btn = document.getElementById('send'), chips = document.getElementById('chips'),
      form = document.getElementById('f');
  var history = [], busy = false;

  // Starter questions: edit freely
  ['What is a qubit?', 'Explain superposition simply', 'What is the latest in quantum computing?', 'What is VQE used for?']
    .forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
      b.onclick = function () { ask(s); }; chips.appendChild(b);
    });

  function add(cls, text) {
    var e = document.createElement('div'); e.className = 'm ' + cls; e.textContent = text;
    log.appendChild(e); log.scrollTop = log.scrollHeight; return e;
  }
  function setBusy(v) { busy = v; btn.disabled = v; q.disabled = v; }

  async function ask(text) {
    text = (text || '').trim(); if (!text || busy) return;
    q.value = ''; chips.style.display = 'none'; add('u', text);
    var out = add('a', 'Thinking…'); setBusy(true);
    try {
      var r = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.concat([{ role: 'user', content: text }]) })
      });
      var data = await r.json().catch(function () { return {}; });
      if (!r.ok) {
        out.textContent = data.error === 'rate_limited'
          ? 'Too many questions at once. Wait a moment and ask again.'
          : 'Something went wrong. Try asking again.';
      } else {
        out.textContent = data.text;
        if (data.sources && data.sources.length) {
          var s = document.createElement('div'); s.className = 'src'; s.append('Sources: ');
          data.sources.forEach(function (x, i) {
            var a = document.createElement('a'); a.href = x.url; a.target = '_blank';
            a.rel = 'noopener noreferrer'; a.textContent = x.title;
            if (i) s.append(' · '); s.appendChild(a);
          });
          out.appendChild(s);
        }
        history.push({ role: 'user', content: text }, { role: 'assistant', content: data.text });
        history = history.slice(-12);
      }
    } catch (e) { out.textContent = 'Cannot reach the server. Check your connection.'; }
    setBusy(false); q.focus();
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(q.value); });
})();
