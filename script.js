// Cursor spotlight
(function () {
  const root = document.documentElement;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.addEventListener('pointermove', (e) => {
    root.style.setProperty('--x', e.clientX + 'px');
    root.style.setProperty('--y', e.clientY + 'px');
  });
})();

// Highlight the sidebar link for the section in view
(function () {
  const links = [...document.querySelectorAll('.toc a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => s && io.observe(s));
})();

// TuffyBot prototype (sample answers only)
(function () {
  const chat = document.getElementById('tb-chat');
  const ask = document.getElementById('tb-ask');
  if (!chat) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const answers = [
    { html: 'Based on your audit, you have 3 open requirements:<ul><li>1 upper-level major elective</li><li>1 humanities course</li><li>6 free elective credits</li></ul>', src: ['Degree audit', 'Major requirements'] },
    { html: "Yes. Most minors take 15–18 credits, and some of your finished courses may already count. Check with your advisor before you declare.", src: ['Minors overview', 'Advising FAQ'] },
  ];
  function add(cls, html) {
    const el = document.createElement('div');
    el.className = 'msg ' + cls;
    el.innerHTML = html;
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
    return el;
  }
  ask.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    b.disabled = true;
    const a = answers[+b.dataset.q];
    add('user', b.textContent);
    const t = add('bot', '<span class="typing" aria-label="TuffyBot is typing"><i></i><i></i><i></i></span>');
    setTimeout(() => {
      t.innerHTML = a.html + '<div class="src">' + a.src.map((s) => `<span>${s}</span>`).join('') + '</div>';
      chat.scrollTop = chat.scrollHeight;
    }, reduce ? 0 : 900);
  });
})();

// Projects list from projects.js
(function () {
  const list = document.getElementById('project-list');
  if (!list || !window.PROJECTS) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  list.innerHTML = window.PROJECTS.map((p) => {
    const links = [];
    if (p.link) links.push(`<a href="${esc(p.link)}" target="_blank" rel="noopener">View project<span class="sr-only"> ${esc(p.title)}</span></a>`);
    if (p.code) links.push(`<a href="${esc(p.code)}" target="_blank" rel="noopener">Code</a>`);
    if (!links.length) links.push('<span class="soon">Link coming soon</span>');
    return `<li class="project">
      <h3>${esc(p.title)}</h3><p class="yr">${esc(p.year)}</p>
      <p>${esc(p.blurb)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="links">${links.join('')}</div>
    </li>`;
  }).join('');
})();
