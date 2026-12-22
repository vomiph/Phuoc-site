/* Chatbox: gửi hội thoại tới POST /api/chat (xem app.py). Chữ hiển thị lấy từ i18n.js. */
(function () {
  var log = document.getElementById('log'), q = document.getElementById('q'),
      btn = document.getElementById('send'), chips = document.getElementById('chips'),
      form = document.getElementById('f');
  var history = [], busy = false;

  function buildChips() {
    chips.textContent = '';
    chipList().forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
      b.onclick = function () { ask(s); }; chips.appendChild(b);
    });
  }
  document.addEventListener('langchange', buildChips); buildChips();

  function add(cls, text) {
    var e = document.createElement('div'); e.className = 'm ' + cls; e.textContent = text;
    log.appendChild(e); log.scrollTop = log.scrollHeight; return e;
  }
  function setBusy(v) { busy = v; btn.disabled = v; q.disabled = v; }

  async function ask(text) {
    text = (text || '').trim(); if (!text || busy) return;
    q.value = ''; chips.style.display = 'none'; add('u', text);
    var out = add('a', t('chat_thinking')); setBusy(true);
    try {
      var r = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.concat([{ role: 'user', content: text }]) })
      });
      var data = await r.json().catch(function () { return {}; });
      if (!r.ok) {
        out.textContent = data.error === 'rate_limited' ? t('chat_err_rate') : t('chat_err');
      } else {
        out.textContent = data.text;
        if (data.sources && data.sources.length) {
          var s = document.createElement('div'); s.className = 'src'; s.append(t('chat_sources'));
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
    } catch (e) { out.textContent = t('chat_err_net'); }
    setBusy(false); q.focus();
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(q.value); });
})();
