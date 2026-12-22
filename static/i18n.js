/* ===========================================================
   NỘI DUNG + SONG NGỮ + BẢNG SETTINGS
   - Chữ đơn lẻ (tiêu đề, bio…): sửa trong STRINGS bên dưới (en / vi)
   - Danh sách (học vấn, thành tích, link, câu hỏi gợi ý): sửa trong LISTS
   - Thêm một mục vào danh sách = thêm một dòng { ... } mới
   =========================================================== */
(function () {
  var STRINGS = {
    en: {
      title: "Võ Minh Phước · Quantum computing researcher",
      metaDesc: "Personal site of Võ Minh Phước, theoretical physics graduate and quantum computing researcher.",
      nav_about: "About", nav_education: "Education", nav_achievements: "Achievements",
      nav_research: "Research", nav_links: "Links", nav_ask: "Ask about quantum",
      sub: "Theoretical physics graduate working on quantum algorithms for chemistry.",
      cta: "See my research",
      h_profile: "Profile", h_education: "Education", h_achievements: "Achievements",
      h_research: "Research", h_links: "Links", h_ask: "Ask about quantum",
      bio1: "I’m a theoretical physics graduate and quantum computing researcher based in Ho Chi Minh City, Vietnam. My work focuses on variational quantum algorithms that simulate molecules on near-term quantum hardware.",
      bio2: "I also explain quantum physics to a general audience on my TikTok channel, Vạch Fact Tìm Fun, through short videos and illustrated posts.",
      thesis_label: "Undergraduate thesis:",
      thesis1: "Improvement of Adaptive Derivative-Assembled Pseudo-Trotter Variational Quantum Eigensolver for molecular electronic structures.",
      thesis2: "Supervised by Dr. Trần Nguyễn Lân. The work combines orbital-based downfolding (OBDF) with ADAPT-VQE, using natural orbitals and operator pruning to shorten circuits for noisy quantum devices.",
      footer: "© Võ Minh Phước · Ho Chi Minh City",
      s_settings: "Settings", s_appearance: "Appearance", s_light: "Light", s_dark: "Dark",
      s_system: "System", s_language: "Language",
      chat_welcome: "Hi, I can answer questions about quantum physics, quantum computing and recent quantum news. What would you like to know?",
      chat_placeholder: "Ask anything about quantum…", chat_send: "Ask", chat_thinking: "Thinking…",
      chat_note: "Answers are written by Claude and may contain mistakes. Check important facts against primary sources.",
      chat_sources: "Sources: ", chat_err_rate: "Too many questions at once. Wait a moment and ask again.",
      chat_err: "Something went wrong. Try asking again.", chat_err_net: "Cannot reach the server. Check your connection."
    },
    vi: {
      title: "Võ Minh Phước · Nghiên cứu điện toán lượng tử",
      metaDesc: "Trang cá nhân của Võ Minh Phước, cử nhân Vật lý lý thuyết, nghiên cứu điện toán lượng tử.",
      nav_about: "Giới thiệu", nav_education: "Học vấn", nav_achievements: "Thành tích",
      nav_research: "Nghiên cứu", nav_links: "Liên kết", nav_ask: "Hỏi về lượng tử",
      sub: "Cử nhân Vật lý lý thuyết, nghiên cứu thuật toán lượng tử cho hóa học.",
      cta: "Xem nghiên cứu",
      h_profile: "Giới thiệu", h_education: "Học vấn", h_achievements: "Thành tích",
      h_research: "Nghiên cứu", h_links: "Liên kết", h_ask: "Hỏi về lượng tử",
      bio1: "Mình là cử nhân Vật lý lý thuyết và nghiên cứu điện toán lượng tử, sống tại Thành phố Hồ Chí Minh. Mình tập trung vào các thuật toán lượng tử biến phân để mô phỏng phân tử trên phần cứng lượng tử thế hệ gần.",
      bio2: "Mình cũng giải thích vật lý lượng tử cho công chúng trên kênh TikTok Vạch Fact Tìm Fun, bằng video ngắn và các bài đăng có hình minh họa.",
      thesis_label: "Khóa luận tốt nghiệp:",
      thesis1: "Cải tiến thuật toán ADAPT-VQE (Adaptive Derivative-Assembled Pseudo-Trotter Variational Quantum Eigensolver) cho cấu trúc điện tử của phân tử.",
      thesis2: "Hướng dẫn bởi TS. Trần Nguyễn Lân. Đề tài kết hợp downfolding theo orbital (OBDF) với ADAPT-VQE, dùng orbital tự nhiên và cắt tỉa toán tử để rút ngắn mạch lượng tử cho thiết bị có nhiễu.",
      footer: "© Võ Minh Phước · TP. Hồ Chí Minh",
      s_settings: "Cài đặt", s_appearance: "Giao diện", s_light: "Sáng", s_dark: "Tối",
      s_system: "Theo hệ thống", s_language: "Ngôn ngữ",
      chat_welcome: "Xin chào, mình có thể trả lời các câu hỏi về vật lý lượng tử, điện toán lượng tử và tin tức lượng tử gần đây. Bạn muốn biết điều gì?",
      chat_placeholder: "Hỏi bất kỳ điều gì về lượng tử…", chat_send: "Hỏi", chat_thinking: "Đang suy nghĩ…",
      chat_note: "Câu trả lời do Claude viết và có thể có sai sót. Hãy kiểm tra thông tin quan trọng với nguồn gốc.",
      chat_sources: "Nguồn: ", chat_err_rate: "Có quá nhiều câu hỏi cùng lúc. Hãy đợi một chút rồi hỏi lại.",
      chat_err: "Có lỗi xảy ra. Hãy thử hỏi lại.", chat_err_net: "Không kết nối được máy chủ. Kiểm tra lại mạng."
    }
  };

  var LISTS = {
    education: [   // thêm mục: copy một dòng { ... }
      { t: { en: "B.Sc. in Theoretical Physics, 2026", vi: "Cử nhân Vật lý lý thuyết, 2026" },
        d: { en: "Faculty of Physics and Engineering Physics, University of Science, VNU-HCM",
             vi: "Khoa Vật lý – Vật lý Kỹ thuật, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM" } },
      { t: { en: "NUS Science Summer Institute 2026", vi: "NUS Science Summer Institute 2026" },
        d: { en: "Admitted to the Physics thematic track, National University of Singapore",
             vi: "Được nhận vào nhánh Vật lý, Đại học Quốc gia Singapore" } }
    ],
    achievements: [
      { t: { en: "Vallet Scholarship, 2024", vi: "Học bổng Vallet, 2024" },
        d: { en: "Awarded the Vallet Scholarship and volunteered at the 2025 ceremony.",
             vi: "Nhận học bổng Vallet và làm tình nguyện viên tại lễ trao học bổng năm 2025." } },
      { t: { en: "Sinh viên 5 Tốt", vi: "Sinh viên 5 Tốt" },
        d: { en: "Held the “Five Good Student” title for 3 consecutive years.",
             vi: "Đạt danh hiệu “Sinh viên 5 Tốt” 3 năm liên tiếp." } },
      { t: { en: "Academic scholarship", vi: "Học bổng khuyến khích học tập" },
        d: { en: "Received the university’s study encouragement scholarship for 6 consecutive semesters.",
             vi: "Nhận học bổng khuyến khích học tập của trường trong 6 học kỳ liên tiếp." } },
      { t: { en: "Research poster, July 2026", vi: "Poster nghiên cứu, 07/2026" },
        d: { en: "Presented improvements to ADAPT-VQE for molecular electronic structure.",
             vi: "Trình bày các cải tiến của ADAPT-VQE cho cấu trúc điện tử phân tử." } }
    ],
    links: [       // thay url bằng link thật
      { url: "https://www.tiktok.com/",   en: "TikTok · Vạch Fact Tìm Fun", vi: "TikTok · Vạch Fact Tìm Fun" },
      { url: "https://github.com/",       en: "GitHub",   vi: "GitHub" },
      { url: "https://www.linkedin.com/", en: "LinkedIn", vi: "LinkedIn" }
    ],
    chips: [       // câu hỏi gợi ý trong chatbox
      { en: "What is a qubit?", vi: "Qubit là gì?" },
      { en: "Explain superposition simply", vi: "Giải thích chồng chập lượng tử đơn giản" },
      { en: "What is the latest in quantum computing?", vi: "Điện toán lượng tử có gì mới?" },
      { en: "What is VQE used for?", vi: "VQE dùng để làm gì?" }
    ]
  };

  /* ---------- Phần xử lý (thường không cần sửa) ---------- */
  var root = document.documentElement;
  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lang = load('lang', (navigator.language || '').toLowerCase().indexOf('vi') === 0 ? 'vi' : 'en');
  if (!STRINGS[lang]) lang = 'en';
  var theme = load('theme', 'system');

  window.t = function (k) { var v = STRINGS[lang][k]; return v != null ? v : (STRINGS.en[k] != null ? STRINGS.en[k] : k); };
  window.tl = function (o) { return o[lang] || o.en; };
  window.chipList = function () { return LISTS.chips.map(window.tl); };

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function fill(id, items, make) { var c = document.getElementById(id); if (!c) return; c.textContent = ''; items.forEach(function (x) { c.appendChild(make(x)); }); }

  function render() {
    root.lang = lang;
    document.title = t('title');
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('metaDesc'));
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria'))); });
    fill('edu-list', LISTS.education, function (x) { var li = el('li'); li.appendChild(el('b', '', tl(x.t))); li.appendChild(el('span', '', tl(x.d))); return li; });
    fill('ach-list', LISTS.achievements, function (x) { var d = el('div'); d.appendChild(el('h3', '', tl(x.t))); d.appendChild(el('p', '', tl(x.d))); return d; });
    fill('links-list', LISTS.links, function (x) { var a = el('a', '', tl(x)); a.href = x.url; return a; });
    document.querySelectorAll('[data-lang-val]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.langVal === lang); });
    document.querySelectorAll('[data-theme-val]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.themeVal === theme); });
    document.dispatchEvent(new Event('langchange'));
  }

  function applyTheme() { root.dataset.theme = theme; render_pressed(); document.dispatchEvent(new Event('themechange')); }
  function render_pressed() { document.querySelectorAll('[data-theme-val]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.themeVal === theme); }); }

  // Bảng settings
  var btn = document.getElementById('settingsBtn'), panel = document.getElementById('settingsPanel');
  function setOpen(o) { panel.hidden = !o; btn.setAttribute('aria-expanded', o); }
  if (btn && panel) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(panel.hidden); });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); btn.focus(); } });
  }
  document.querySelectorAll('[data-theme-val]').forEach(function (b) {
    b.addEventListener('click', function () { theme = b.dataset.themeVal; save('theme', theme); applyTheme(); });
  });
  document.querySelectorAll('[data-lang-val]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.langVal; save('lang', lang); render(); });
  });

  applyTheme(); render();
})();
