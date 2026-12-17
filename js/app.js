'use strict';
(() => {
  // Rename the site here.
  const BRAND = { name: 'BookApp', mark: 'bookapp' };

  const { COMICS, CHAPTER_NAMES, PROSE } = window.BOOK_DATA;
  const PER_PAGE = 12;
  const DAY = 864e5;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const today = new Date(); today.setHours(0, 0, 0, 0);

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  const fmtDate = d => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
  const fmtNum = n => new Intl.NumberFormat('vi-VN').format(n);
  const byId = id => COMICS.find(c => c.id === id);
  const detailUrl = c => `truyen.html?id=${encodeURIComponent(c.id)}`;
  const readUrl = (c, n) => `doc.html?id=${encodeURIComponent(c.id)}&ch=${n}`;

  function hash(s) {
    let h = 1779033703 ^ s.length;
    for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return h >>> 0;
  }
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage unavailable */ } }
  };

  /* ---------- chapters ---------- */
  function chapterLabel(c, n) {
    const name = CHAPTER_NAMES[(hash(c.id) + n) % CHAPTER_NAMES.length];
    return c.style === 'oneshot' ? 'Truyện ngắn' : `Chương ${n}: ${name}`;
  }
  function chapters(c) {
    const latest = today.getTime() - c.daysAgo * DAY;
    return Array.from({ length: c.chapters }, (_, i) => {
      const n = i + 1;
      return { n, label: chapterLabel(c, n), date: new Date(latest - (c.chapters - n) * c.every * DAY) };
    });
  }
  const isNew = d => today - d <= 2 * DAY;
  function relDay(d) {
    const days = Math.round((today - d) / DAY);
    return days <= 0 ? 'Hôm nay' : days === 1 ? 'Hôm qua' : days < 7 ? `${days} ngày trước` : fmtDate(d);
  }

  /* ---------- icons ---------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    heart: '<path d="M19.5 12.6 12 20l-7.5-7.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 7.5 6z"/>',
    heartFill: '<path fill="currentColor" d="M19.5 12.6 12 20l-7.5-7.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 7.5 6z"/>',
    book: '<path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-6A1.5 1.5 0 0 1 2 16z"/><path d="M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h6a1.5 1.5 0 0 0 1.5-1.5z"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    type: '<path d="M4 7V5h11v2M9.5 5v14M7.5 19h4M14 13v-1.5h7V13M17.5 11.5V19M16 19h3"/>',
    sort: '<path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/>',
    pause: '<path fill="currentColor" stroke="none" d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
    play: '<path fill="currentColor" stroke="none" d="M7 4.5v15l12-7.5z"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

  const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z';
  function stars(r) {
    const row = `<span class="stars-row">${`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}"/></svg>`.repeat(5)}</span>`;
    return `<span class="stars" role="img" aria-label="Đánh giá ${r} trên 5"><span class="stars-base">${row}</span><span class="stars-fill" style="width:${(r / 5) * 100}%">${row}</span></span>`;
  }

  /* ---------- covers ---------- */
  // Cover photos are free-licence Unsplash images (unsplash.com/license), hotlinked and cropped to 5:7.
  // The story's palette colour shows while the photo loads, or if it fails.
  const photoUrl = (c, w) => `https://images.unsplash.com/${c.photo}?w=${w}&h=${Math.round(w * 1.4)}&fit=crop&crop=entropy&auto=format&q=70`;
  function cover(c, { eager = false } = {}) {
    return `<div class="book" role="img" aria-label="Bìa truyện ${esc(c.title)}" style="--book-bg:${c.palette[0]}">
  ${c.photo ? `<img src="${photoUrl(c, 240)}" srcset="${photoUrl(c, 240)} 240w, ${photoUrl(c, 480)} 480w" sizes="(max-width: 640px) 120px, 220px" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.remove()">` : ''}
  <div class="book-text" aria-hidden="true"><span class="book-imprint">${BRAND.mark}</span><strong>${esc(c.title)}</strong><span class="book-author">${esc(c.author)}</span></div>
</div>`;
  }

  /* ---------- shared chrome ---------- */
  const SOON = 'data-soon';
  function currentSection() {
    if (page !== 'list' || params.get('q') || params.get('the-loai')) return '';
    if (params.has('tu-truyen')) return 'shelf';
    return params.get('trang-thai') === 'hoan-thanh' ? 'done' : 'new';
  }
  const NAV = [
    { label: 'Truyện mới', href: 'index.html', key: 'new' },
    { label: 'Hoàn thành', href: 'index.html?trang-thai=hoan-thanh', key: 'done' },
    { label: 'Tủ truyện', href: 'index.html?tu-truyen', key: 'shelf' },
    { label: 'Viết truyện' }
  ];
  const HELP = ['Hỏi & Đáp', 'Liên hệ', 'Về chúng tôi'];
  const navLink = (n, sec) => n.href
    ? `<li><a href="${n.href}"${n.key === sec ? ' aria-current="page"' : ''}>${n.label}</a></li>`
    : `<li><a href="#" ${SOON}>${n.label}</a></li>`;
  // Same drawing as the favicon in the HTML shells.
  const LOGO_MARK = '<svg class="logo-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="currentColor"/><rect x="7.5" y="5" width="4.6" height="22" rx="1.5" fill="#fff"/><circle cx="17.6" cy="19.6" r="5.4" fill="none" stroke="#fff" stroke-width="4.4"/></svg>';
  const logo = (tag = 'a') => tag === 'a'
    ? `<a class="logo" href="index.html" aria-label="${BRAND.name}, trang chủ">${LOGO_MARK}<span>${BRAND.name}</span></a>`
    : `<span class="logo" aria-hidden="true">${LOGO_MARK}<span>${BRAND.name}</span></span>`;

  function renderChrome() {
    const sec = currentSection();
    const q = page === 'list' ? params.get('q') || '' : '';
    $('#site-header').outerHTML = `
<header class="site-header">
  <div class="container header-inner">
    ${logo()}
    <nav class="main-nav" aria-label="Danh mục chính"><ul>${NAV.map(n => navLink(n, sec)).join('')}</ul></nav>
    <form class="header-search${q ? ' is-open' : ''}" id="search-bar" role="search" action="index.html">
      <label class="sr-only" for="search-input">Tìm truyện</label>
      ${icon('search')}
      <input id="search-input" name="q" type="search" value="${esc(q)}" placeholder="Tìm tên truyện, tác giả…" autocomplete="off" enterkeyhint="search" required>
    </form>
    <div class="header-actions">
      <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Giao diện tối">${icon('moon').replace('class="icon"', 'class="icon i-moon"')}${icon('sun').replace('class="icon"', 'class="icon i-sun"')}</button>
      <button class="btn btn-quiet auth-btn" type="button" data-auth="login">Đăng nhập</button>
      <button class="btn btn-primary auth-btn" type="button" data-auth="register">Đăng ký</button>
      <button class="icon-btn search-toggle" type="button" id="search-toggle" aria-label="Tìm kiếm" aria-expanded="${q ? 'true' : 'false'}" aria-controls="search-bar">${icon('search')}</button>
      <button class="icon-btn menu-toggle" type="button" id="menu-toggle" aria-label="Mở menu" aria-haspopup="dialog">${icon('menu')}</button>
    </div>
  </div>
</header>
<dialog class="drawer" id="drawer" aria-label="Menu">
  <div class="drawer-head">
    ${logo('span')}
    <button class="icon-btn" type="button" data-close aria-label="Đóng menu">${icon('x')}</button>
  </div>
  <nav aria-label="Menu di động">
    <ul>${NAV.map(n => navLink(n, sec)).join('')}</ul>
    <ul class="minor">${HELP.map(l => `<li><a href="#" ${SOON}>${l}</a></li>`).join('')}</ul>
  </nav>
  <div class="drawer-auth">
    <button class="btn btn-outline" type="button" data-auth="login">Đăng nhập</button>
    <button class="btn btn-primary" type="button" data-auth="register">Đăng ký</button>
  </div>
</dialog>`;

    const col = (title, links) => `<div class="footer-col"><h2>${title}</h2><ul>${links.join('')}</ul></div>`;
    const soonLi = l => `<li><a href="#" ${SOON}>${l}</a></li>`;
    $('#site-footer').outerHTML = `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      ${logo()}
      <p>Nơi đọc và viết truyện chữ, miễn phí.</p>
    </div>
    ${col('Đọc truyện', NAV.slice(0, 3).map(n => `<li><a href="${n.href}">${n.label}</a></li>`))}
    ${col('Sáng tác', ['Viết truyện', 'Hướng dẫn cho tác giả'].map(soonLi))}
    ${col('Hỗ trợ', [...HELP, 'Điều khoản sử dụng'].map(soonLi))}
  </div>
  <div class="container footer-base">
    <p>© ${today.getFullYear()} ${BRAND.name}</p>
    <p>Tên truyện, tác giả và số liệu trên trang là dữ liệu minh họa. Ảnh bìa: <a href="https://unsplash.com/license" rel="noopener">Unsplash</a>.</p>
  </div>
</footer>
<button class="to-top" type="button" id="to-top" aria-label="Lên đầu trang">${icon('up')}</button>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
${authDialog()}`;
    bindChrome();
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2800);
  }

  /* ---------- theme: <html data-theme>, saved in ba:theme, first set by the inline script in <head> ---------- */
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  function syncTheme() {
    $$('[data-theme-toggle]').forEach(b => b.setAttribute('aria-pressed', String(isDark())));
    $$('[data-dark]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dark === String(isDark()))));
  }
  function setTheme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    store.set('ba:theme', dark ? 'dark' : 'light');
    syncTheme();
  }

  function bindChrome() {
    syncTheme();
    $('[data-theme-toggle]').addEventListener('click', () => setTheme(!isDark()));
    document.addEventListener('click', e => {
      const soon = e.target.closest(`[${SOON}]`);
      if (soon) {
        e.preventDefault();
        const name = soon.getAttribute('aria-label') || soon.textContent.trim();
        toast(`“${name}” chưa có trong bản giao diện này.`);
      }
      const auth = e.target.closest('[data-auth]');
      if (auth) { $('#drawer').close(); openAuth(auth.dataset.auth); }
    });

    const searchBtn = $('#search-toggle'), bar = $('#search-bar'), input = $('#search-input');
    // The search field is always shown on wide screens; the toggle only exists on narrow ones.
    const setSearch = open => {
      bar.classList.toggle('is-open', open);
      searchBtn.setAttribute('aria-expanded', String(open));
      if (open) input.focus(); else searchBtn.focus();
    };
    searchBtn.addEventListener('click', () => setSearch(!bar.classList.contains('is-open')));
    bar.addEventListener('keydown', e => { if (e.key === 'Escape' && searchBtn.offsetParent) setSearch(false); });
    bar.addEventListener('submit', e => { if (!input.value.trim()) { e.preventDefault(); input.focus(); } });

    const drawer = $('#drawer');
    $('#menu-toggle').addEventListener('click', () => drawer.showModal());
    drawer.addEventListener('click', e => { if (e.target === drawer || e.target.closest('[data-close]')) drawer.close(); });

    const top = $('#to-top');
    const onScroll = () => top.classList.toggle('is-visible', scrollY > 600);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    top.addEventListener('click', () => {
      scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      $('#main').focus({ preventScroll: true });
    });

    bindAuth();
  }

  /* ---------- auth dialog (UI only) ---------- */
  function field(id, label, attrs) {
    return `<div class="field"><label for="${id}">${label}</label><input id="${id}" name="${id}" ${attrs} aria-describedby="${id}-err"><p class="field-error" id="${id}-err" hidden></p></div>`;
  }
  function authDialog() {
    return `
<dialog class="auth-dialog" id="auth" aria-labelledby="auth-heading">
  <h2 class="sr-only" id="auth-heading">Tài khoản</h2>
  <div class="auth-top">
    <div class="auth-tabs" role="tablist" aria-label="Tài khoản">
      <button type="button" role="tab" id="tab-login" aria-controls="form-login" data-tab="login">Đăng nhập</button>
      <button type="button" role="tab" id="tab-register" aria-controls="form-register" data-tab="register">Đăng ký</button>
    </div>
    <button class="auth-close" type="button" data-close aria-label="Đóng">${icon('x')}</button>
  </div>
  <form class="auth-form" id="form-login" role="tabpanel" aria-labelledby="tab-login" novalidate>
    ${field('login-email', 'Email', 'type="email" autocomplete="email" required')}
    ${field('login-pass', 'Mật khẩu', 'type="password" autocomplete="current-password" required minlength="6"')}
    <div class="form-row">
      <label class="check"><input type="checkbox" name="remember"> Ghi nhớ đăng nhập</label>
      <button class="link-btn" type="button" data-tab="forgot">Quên mật khẩu?</button>
    </div>
    <p class="form-note" role="status" hidden></p>
    <button class="btn btn-primary" type="submit">Đăng nhập</button>
  </form>
  <form class="auth-form" id="form-register" role="tabpanel" aria-labelledby="tab-register" novalidate hidden>
    ${field('reg-name', 'Tên hiển thị', 'type="text" autocomplete="nickname" required maxlength="40"')}
    ${field('reg-email', 'Email', 'type="email" autocomplete="email" required')}
    ${field('reg-pass', 'Mật khẩu', 'type="password" autocomplete="new-password" required minlength="6"')}
    ${field('reg-pass2', 'Nhập lại mật khẩu', 'type="password" autocomplete="new-password" required data-match="reg-pass" data-req="Vui lòng nhập lại mật khẩu."')}
    <p class="form-note" role="status" hidden></p>
    <button class="btn btn-primary" type="submit">Tạo tài khoản</button>
  </form>
  <form class="auth-form" id="form-forgot" novalidate hidden>
    <h3>Quên mật khẩu?</h3>
    <p class="hint">Nhập email đã đăng ký, chúng tôi sẽ gửi liên kết đặt lại mật khẩu.</p>
    ${field('forgot-email', 'Email', 'type="email" autocomplete="email" required')}
    <p class="form-note" role="status" hidden></p>
    <button class="btn btn-primary" type="submit">Gửi liên kết đặt lại</button>
    <button class="link-btn" type="button" data-tab="login">← Quay lại đăng nhập</button>
  </form>
</dialog>`;
  }

  function openAuth(tab) {
    const dlg = $('#auth');
    showAuthTab(tab);
    if (!dlg.open) dlg.showModal();
    $(`#form-${tab} input`).focus();
  }
  function showAuthTab(tab) {
    ['login', 'register', 'forgot'].forEach(t => { $(`#form-${t}`).hidden = t !== tab; });
    $$('#auth [role="tab"]').forEach(b => {
      const on = b.dataset.tab === tab || (tab === 'forgot' && b.dataset.tab === 'login');
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
  }
  function fieldMessage(input) {
    const label = input.labels[0].textContent.toLowerCase();
    const v = input.validity;
    if (v.valueMissing) return input.dataset.req || `Vui lòng nhập ${label}.`;
    if (v.typeMismatch) return 'Email chưa đúng định dạng, ví dụ: ten@email.com.';
    if (v.tooShort) return `Mật khẩu cần ít nhất ${input.minLength} ký tự.`;
    if (v.customError) return input.validationMessage;
    return '';
  }
  function bindAuth() {
    const dlg = $('#auth');
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
      const t = e.target.closest('[data-tab]');
      if (t) { showAuthTab(t.dataset.tab); $(`#form-${t.dataset.tab} input`).focus(); }
    });
    $('.auth-tabs', dlg).addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const next = $('#tab-login').getAttribute('aria-selected') === 'true' ? 'register' : 'login';
      showAuthTab(next);
      $(`#tab-${next}`).focus();
    });
    $$('.auth-form', dlg).forEach(form => {
      const validate = input => {
        const m = input.dataset.match;
        if (m) input.setCustomValidity(input.value && input.value !== $(`#${m}`).value ? 'Mật khẩu nhập lại không khớp.' : '');
        const msg = fieldMessage(input);
        const err = $(`#${input.id}-err`);
        err.textContent = msg;
        err.hidden = !msg;
        input.setAttribute('aria-invalid', String(Boolean(msg)));
        return !msg;
      };
      form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') validate(e.target); });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const inputs = $$('.field input', form);
        const bad = inputs.filter(i => !validate(i));
        const note = $('.form-note', form);
        if (bad.length) { note.hidden = true; bad[0].focus(); return; }
        note.textContent = 'Đây là bản giao diện: tài khoản chưa được kết nối máy chủ nên chưa thể xử lý yêu cầu.';
        note.hidden = false;
      });
    });
  }

  /* ---------- list page ---------- */
  function updateItem(c) {
    const ch = chapters(c).at(-1);
    return `<li class="story-row">
  <a class="cover-link" href="${detailUrl(c)}" tabindex="-1" aria-hidden="true">${cover(c)}</a>
  <div class="story-body">
    <h3 class="story-title">${c.adult ? '<span class="badge-adult" title="Dành cho độc giả từ 18 tuổi">18+</span>' : ''}<a href="${detailUrl(c)}">${esc(c.title)}</a></h3>
    <p class="story-meta">${esc(c.author)} · <span class="score"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}"/></svg><span class="sr-only">Đánh giá </span>${c.rating}</span></p>
    <p class="story-synopsis">${esc(c.desc)}</p>
    <p class="latest${isNew(ch.date) ? ' is-new' : ''}"><a href="${readUrl(c, ch.n)}" title="${esc(ch.label)}">${esc(ch.label.split(':')[0])}</a><span aria-hidden="true">·</span><time datetime="${ch.date.toISOString().slice(0, 10)}">${relDay(ch.date)}</time>${isNew(ch.date) ? '<span class="sr-only">, chương mới</span>' : ''}</p>
  </div>
</li>`;
  }

  function continueCard([id, n]) {
    const c = byId(id);
    if (!c || n > c.chapters) return '';
    return `<li class="resume">
  <a class="cover-link" href="${readUrl(c, n)}" tabindex="-1" aria-hidden="true">${cover(c)}</a>
  <div class="resume-body">
    <h3 class="story-title"><a href="${readUrl(c, n)}">${esc(c.title)}</a></h3>
    <p class="story-meta">${c.style === 'oneshot' ? 'Truyện ngắn' : `Chương ${n} / ${c.chapters}`}</p>
    <div class="progress" role="progressbar" aria-label="Đã đọc" aria-valuemin="0" aria-valuemax="${c.chapters}" aria-valuenow="${n}"><span style="width:${(n / c.chapters) * 100}%"></span></div>
  </div>
</li>`;
  }

  function ranking() {
    const top = [...COMICS].sort((a, b) => b.views - a.views).slice(0, 8);
    return `<aside class="rank" aria-labelledby="rank-title">
  <h2 class="section-title" id="rank-title">Đọc nhiều nhất</h2>
  <ol>${top.map(c => `<li><a href="${detailUrl(c)}"><strong>${esc(c.title)}</strong><span>${fmtNum(c.views)} lượt đọc</span></a></li>`).join('')}</ol>
</aside>`;
  }

  function hero(items) {
    if (!items.length) return '';
    const slides = items.map((c, i) => {
      const [bg] = c.palette;
      const last = chapters(c).at(-1);
      return `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${items.length}" style="--s-bg:${bg}">
  ${c.photo ? `<img class="slide-photo" src="https://images.unsplash.com/${c.photo}?w=1400&h=560&fit=crop&crop=entropy&auto=format&q=70" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async" onerror="this.remove()">` : ''}
  <div class="slide-inner">
    <div class="slide-text">
      <h2 class="slide-title"><a href="${detailUrl(c)}">${esc(c.title)}</a></h2>
      <p class="slide-desc">${esc(c.desc)}</p>
      <ul class="slide-tags" aria-label="Thể loại">${c.genres.map(g => `<li>${g}</li>`).join('')}</ul>
      <div class="slide-actions">
        <a class="btn btn-solid" href="${readUrl(c, last.n)}">${icon('book')} Đọc ${esc(last.label.split(':')[0])}</a>
        <a class="btn btn-ghost" href="${detailUrl(c)}">Chi tiết</a>
      </div>
    </div>
    <a class="slide-cover" href="${detailUrl(c)}" tabindex="-1" aria-hidden="true">${cover(c, { eager: !i })}</a>
  </div>
</div>`;
    }).join('');
    return `<section class="hero" aria-roledescription="carousel" aria-label="Truyện nổi bật">
  <div class="slides" aria-live="off">${slides}</div>
  <button class="hero-arrow hero-prev" type="button" aria-label="Truyện trước">${icon('left')}</button>
  <button class="hero-arrow hero-next" type="button" aria-label="Truyện tiếp theo">${icon('right')}</button>
  <div class="hero-controls">
    <button class="hero-pause" type="button" aria-label="Tạm dừng tự chuyển">${icon('pause')}</button>
    ${items.map((c, i) => `<button class="hero-dot" type="button" aria-label="Xem ${esc(c.title)}"></button>`).join('')}
  </div>
</section>`;
  }

  function initHero(root) {
    if (!root) return;
    const track = $('.slides', root), slides = [...track.children], dots = $$('.hero-dot', root), pauseBtn = $('.hero-pause', root);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, timer = null, paused = reduce, holding = false;
    const go = n => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(${-i * 100}%)`;
      slides.forEach((s, k) => { s.inert = k !== i; });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    const tick = () => {
      clearInterval(timer);
      if (!paused && !holding && !document.hidden) timer = setInterval(() => go(i + 1), 6000);
    };
    const setPaused = p => {
      paused = p;
      pauseBtn.innerHTML = icon(p ? 'play' : 'pause');
      pauseBtn.setAttribute('aria-label', p ? 'Tiếp tục tự chuyển' : 'Tạm dừng tự chuyển');
      tick();
    };
    $('.hero-prev', root).addEventListener('click', () => { go(i - 1); tick(); });
    $('.hero-next', root).addEventListener('click', () => { go(i + 1); tick(); });
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); tick(); }));
    pauseBtn.addEventListener('click', () => setPaused(!paused));
    root.addEventListener('pointerenter', () => { holding = true; tick(); });
    root.addEventListener('pointerleave', () => { holding = false; tick(); });
    root.addEventListener('focusin', () => { holding = true; tick(); });
    root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) { holding = false; tick(); } });
    document.addEventListener('visibilitychange', tick);
    let x0 = null;
    root.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    root.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) { go(dx < 0 ? i + 1 : i - 1); tick(); }
    });
    go(0);
    setPaused(paused);
  }

  function renderList() {
    const q = (params.get('q') || '').trim();
    const genre = params.get('the-loai');
    const done = params.get('trang-thai') === 'hoan-thanh';
    const shelf = params.has('tu-truyen');
    let items = [...COMICS];
    let heading, clear = '';
    if (q) {
      const nq = norm(q);
      items = items.filter(c => norm(`${c.title} ${c.author}`).includes(nq));
      heading = `Kết quả cho “${esc(q)}”`;
      clear = '<a class="clear" href="index.html">Xóa tìm kiếm</a>';
    } else if (genre) {
      items = items.filter(c => c.genres.includes(genre));
      heading = `Thể loại: ${esc(genre)}`;
      clear = '<a class="clear" href="index.html">Tất cả truyện</a>';
    } else if (shelf) {
      const ids = store.get('ba:follows', []);
      items = items.filter(c => ids.includes(c.id));
      heading = 'Tủ truyện của bạn';
    } else {
      if (done) items = items.filter(c => c.status === 'Hoàn thành');
      heading = done ? 'Truyện đã hoàn thành' : 'Mới cập nhật';
    }
    items.sort((a, b) => a.daysAgo - b.daysAgo || b.views - a.views);
    const home = !q && !genre && !shelf && !done;
    const resume = home ? Object.entries(store.get('ba:history', {})).reverse().map(continueCard).filter(Boolean).slice(0, 4) : [];

    document.title = `${q ? `Tìm “${q}”` : genre ? `Thể loại ${genre}` : shelf ? 'Tủ truyện' : done ? 'Truyện hoàn thành' : 'Truyện mới cập nhật'} – ${BRAND.name}`;
    $('#main').innerHTML = `
<div class="container">
  ${home ? `<h1 class="sr-only">${BRAND.name}: đọc truyện chữ</h1>${hero(items.filter(c => c.featured))}` : ''}
  ${resume.length ? `<section class="block" aria-labelledby="resume-title">
    <div class="section-head"><h2 class="section-title" id="resume-title">Đọc tiếp</h2></div>
    <ul class="resume-grid">${resume.join('')}</ul>
  </section>` : ''}
  <div class="home-grid">
    <section class="block" aria-labelledby="list-title">
      <div class="section-head">
        <${home ? 'h2' : 'h1'} class="section-title" id="list-title">${heading}</${home ? 'h2' : 'h1'}>
        ${q || genre ? `<span class="section-count">${items.length} truyện · ${clear}</span>` : ''}
      </div>
      ${items.length
        ? `<ul class="story-grid" id="story-grid">${items.map(updateItem).join('')}</ul>
           ${items.length > PER_PAGE ? `<button class="btn btn-outline more-btn" type="button" id="more">Xem thêm truyện</button>` : ''}`
        : shelf ? `<div class="empty"><h2>Tủ truyện đang trống</h2><p>Bấm “Theo dõi” ở trang truyện để lưu truyện vào đây và đọc tiếp sau.</p><a class="btn btn-primary" href="index.html">Tìm truyện để đọc</a></div>`
        : `<div class="empty"><h2>Không tìm thấy truyện nào</h2><p>Thử tìm bằng tên khác, tên tác giả, hoặc gõ không dấu, ví dụ “tiem banh mi”.</p><a class="btn btn-primary" href="index.html">Xem truyện mới cập nhật</a></div>`}
    </section>
    ${ranking()}
  </div>
</div>`;
    initHero($('.hero'));

    // "Xem thêm": reveal PER_PAGE more rows at a time, then move focus to the first new one.
    const rows = $$('#story-grid > li'), more = $('#more');
    let shown = PER_PAGE;
    const paint = () => { rows.forEach((r, k) => { r.hidden = k >= shown; }); if (more) more.hidden = shown >= rows.length; };
    paint();
    more?.addEventListener('click', () => {
      const first = rows[shown];
      shown += PER_PAGE;
      paint();
      $('a:not([tabindex])', first)?.focus();
    });
  }

  /* ---------- detail page ---------- */
  function notFound(title, text, href = 'index.html', cta = 'Về trang chủ') {
    document.title = `${title} – ${BRAND.name}`;
    $('#main').innerHTML = `<div class="container empty"><h1>${title}</h1><p>${text}</p><a class="btn btn-primary" href="${href}">${cta}</a></div>`;
  }

  function renderDetail() {
    const c = byId(params.get('id'));
    if (!c) return notFound('Không tìm thấy truyện', 'Đường dẫn có thể đã thay đổi, hoặc truyện không còn trên trang.');
    const chs = chapters(c);
    const last = chs.at(-1);
    const history = store.get('ba:history', {});
    const reading = history[c.id] && history[c.id] <= chs.length ? history[c.id] : null;
    const follows = store.get('ba:follows', []);
    const related = COMICS.filter(o => o.id !== c.id && o.genres.some(g => c.genres.includes(g)))
      .sort((a, b) => b.genres.filter(g => c.genres.includes(g)).length - a.genres.filter(g => c.genres.includes(g)).length || b.rating - a.rating)
      .slice(0, 5);

    document.title = `${c.title} – ${BRAND.name}`;
    $('#main').innerHTML = `
<div class="container">
  <nav class="crumbs" aria-label="Breadcrumb"><ol>
    <li><a href="index.html">Trang chủ</a></li>
    <li><a href="index.html">Truyện</a></li>
    <li><span aria-current="page">${esc(c.title)}</span></li>
  </ol></nav>
  <div class="detail">
    <article>
      <div class="title-head">
        <div class="title-cover">${cover(c, { eager: true })}</div>
        <div class="title-info">
          <h1 class="title-name">${c.adult ? '<span class="badge-adult" title="Dành cho độc giả từ 18 tuổi">18+</span>' : ''}${esc(c.title)}</h1>
          <div class="rating rating-lg">${stars(c.rating)}<span>${c.rating}/5</span><span class="rating-votes">(${fmtNum(c.votes)} đánh giá)</span></div>
        </div>
        <dl class="meta">
            <dt>Tác giả</dt><dd>${esc(c.author)}</dd>
            <dt>Thể loại</dt><dd class="genres">${c.genres.map(g => `<a class="chip" href="index.html?the-loai=${encodeURIComponent(g)}">${g}</a>`).join('')}</dd>
            <dt>Tình trạng</dt><dd class="${c.status === 'Đang tiến hành' ? 'status-on' : ''}">${c.status}</dd>
            <dt>Số chương</dt><dd>${fmtNum(chs.length)}</dd>
            <dt>Lượt đọc</dt><dd>${fmtNum(c.views)}</dd>
            <dt>Cập nhật</dt><dd><time datetime="${last.date.toISOString().slice(0, 10)}">${fmtDate(last.date)}</time></dd>
          </dl>
        <div class="actions">
          ${reading
            ? `<a class="btn btn-primary" href="${readUrl(c, reading)}">${icon('book')} Đọc tiếp ${esc(chapterLabel(c, reading).split(':')[0])}</a><a class="btn btn-outline" href="${readUrl(c, 1)}">Đọc từ đầu</a>`
            : `<a class="btn btn-primary" href="${readUrl(c, 1)}">${icon('book')} Đọc từ đầu</a>${chs.length > 1 ? `<a class="btn btn-outline" href="${readUrl(c, last.n)}">Đọc mới nhất</a>` : ''}`}
          <button class="btn btn-outline" type="button" id="follow" aria-pressed="${follows.includes(c.id)}"></button>
        </div>
      </div>

      <h2 class="block-title">Giới thiệu</h2>
      <div class="desc"><p>${esc(c.desc)}</p></div>

      <h2 class="block-title" id="chapters-title">Danh sách chương <small>${fmtNum(chs.length)} chương</small></h2>
      ${chs.length > 8 ? `<div class="chap-tools">
        <label class="sr-only" for="chap-filter">Tìm chương</label>
        <input id="chap-filter" type="search" placeholder="Tìm chương, ví dụ: 12" autocomplete="off">
        <button class="btn btn-outline" type="button" id="chap-sort" aria-pressed="false">${icon('sort')} <span>Cũ nhất trước</span></button>
      </div>` : ''}
      <ul class="chap-table" id="chap-table" aria-labelledby="chapters-title"></ul>
    </article>
    <aside aria-labelledby="related-title">
      <h2 class="side-title" id="related-title">Truyện cùng thể loại</h2>
      <ul class="side-list">${related.map(o => `<li>
        <a class="cover-link" href="${detailUrl(o)}" tabindex="-1" aria-hidden="true">${cover(o)}</a>
        <div><h3><a href="${detailUrl(o)}">${esc(o.title)}</a></h3>
          <div class="rating">${stars(o.rating)}<span>${o.rating}</span></div>
          <p>${esc(o.genres.join(', '))} · ${fmtNum(o.views)} lượt đọc</p></div>
      </li>`).join('')}</ul>
    </aside>
  </div>
</div>`;

    const followBtn = $('#follow');
    const paintFollow = () => {
      const on = followBtn.getAttribute('aria-pressed') === 'true';
      followBtn.innerHTML = `${icon(on ? 'heartFill' : 'heart')} ${on ? 'Đang theo dõi' : 'Theo dõi'}`;
    };
    paintFollow();
    followBtn.addEventListener('click', () => {
      const on = followBtn.getAttribute('aria-pressed') !== 'true';
      const list = store.get('ba:follows', []).filter(id => id !== c.id);
      if (on) list.push(c.id);
      store.set('ba:follows', list);
      followBtn.setAttribute('aria-pressed', String(on));
      paintFollow();
      toast(on ? 'Đã thêm vào danh sách theo dõi trên trình duyệt này.' : 'Đã bỏ theo dõi.');
    });

    const table = $('#chap-table'), filter = $('#chap-filter'), sortBtn = $('#chap-sort');
    const LIMIT = 20;
    let oldestFirst = false, showAll = false;
    const paintChapters = () => {
      const nq = filter ? norm(filter.value.trim()) : '';
      let list = chs.filter(ch => !nq || norm(ch.label).includes(nq) || String(ch.n) === nq);
      if (!oldestFirst) list = list.slice().reverse();
      const hidden = nq || showAll ? 0 : Math.max(0, list.length - LIMIT);
      if (hidden) list = list.slice(0, LIMIT);
      moreBtn.hidden = !hidden;
      moreBtn.textContent = `Xem tất cả ${fmtNum(chs.length)} chương`;
      table.innerHTML = list.length
        ? list.map(ch => `<li><a href="${readUrl(c, ch.n)}"${ch.n === reading ? ' class="is-current"' : ''}><span>${esc(ch.label)}${ch.n === reading ? '<span class="reading-tag">Đang đọc</span>' : ''}${isNew(ch.date) ? ' <span class="tag-new">Mới</span>' : ''}</span><time datetime="${ch.date.toISOString().slice(0, 10)}">${fmtDate(ch.date)}</time></a></li>`).join('')
        : `<li class="chap-empty">Không có chương nào khớp với “${esc(filter.value.trim())}”.</li>`;
    };
    const moreBtn = document.createElement('button');
    Object.assign(moreBtn, { type: 'button', className: 'btn btn-outline chap-more' });
    table.after(moreBtn);
    moreBtn.addEventListener('click', () => {
      showAll = true;
      paintChapters();
      table.children[LIMIT]?.querySelector('a')?.focus();
    });
    paintChapters();
    filter?.addEventListener('input', paintChapters);
    sortBtn?.addEventListener('click', () => {
      oldestFirst = !oldestFirst;
      sortBtn.setAttribute('aria-pressed', String(oldestFirst));
      $('span', sortBtn).textContent = oldestFirst ? 'Mới nhất trước' : 'Cũ nhất trước';
      paintChapters();
    });
  }

  /* ---------- reader ---------- */
  const SIZES = [16, 17, 18, 20, 22];
  function renderRead() {
    const c = byId(params.get('id'));
    if (!c) return notFound('Không tìm thấy truyện', 'Đường dẫn có thể đã thay đổi, hoặc truyện không còn trên trang.');
    const chs = chapters(c);
    const raw = params.get('ch');
    const n = raw === null ? 1 : Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > chs.length) {
      return notFound('Chương này không tồn tại', `“${esc(c.title)}” hiện có ${chs.length} chương.`, detailUrl(c), 'Xem danh sách chương');
    }
    const ch = chs[n - 1];
    const short = ch.label.split(':')[0];
    const history = store.get('ba:history', {});
    const { [c.id]: _old, ...rest } = history; // newest read goes last, for "Đọc tiếp"
    store.set('ba:history', { ...rest, [c.id]: n });
    const prefs = { size: 18, ...store.get('ba:reader', {}) };
    if (!SIZES.includes(prefs.size)) prefs.size = 18;

    const prev = n > 1 ? readUrl(c, n - 1) : null;
    const next = n < chs.length ? readUrl(c, n + 1) : null;
    const navBtn = (href, dir) => {
      const label = dir === 'prev' ? 'Chương trước' : 'Chương sau';
      const inner = dir === 'prev' ? `${icon('left')}<span class="rb-label">Trước</span>` : `<span class="rb-label">Sau</span>${icon('right')}`;
      return href
        ? `<a class="rb-btn" href="${href}" aria-label="${label}">${inner}</a>`
        : `<a class="rb-btn" aria-label="${label}" aria-disabled="true" role="link">${inner}</a>`;
    };
    const select = id => `<label class="sr-only" for="${id}">Chọn chương</label><select class="rb-select" id="${id}" data-chapter-select>${chs.slice().reverse().map(o => `<option value="${o.n}"${o.n === n ? ' selected' : ''}>${esc(o.label.split(':')[0])}</option>`).join('')}</select>`;
    const start = (n * 3 + hash(c.id)) % PROSE.length;
    const paras = Array.from({ length: PROSE.length }, (_, k) => PROSE[(start + k) % PROSE.length]);

    document.title = `${c.title} – ${ch.label} – ${BRAND.name}`;
    $('#main').innerHTML = `
<div class="reader-bar" id="reader-bar">
  <div class="container reader-bar-inner">
    <div class="reader-crumb"><a href="${detailUrl(c)}">${esc(c.title)}</a><span aria-hidden="true">›</span><span>${esc(short)}</span></div>
    ${navBtn(prev, 'prev')}
    ${select('chapter-top')}
    ${navBtn(next, 'next')}
    <button class="rb-btn" type="button" popovertarget="read-settings" aria-label="Cỡ chữ và màu nền">${icon('type')}</button>
    <a class="rb-btn" href="${detailUrl(c)}" aria-label="Danh sách chương">${icon('list')}</a>
  </div>
  <div class="reader-progress" id="reader-progress" aria-hidden="true"></div>
</div>
<div class="read-settings" id="read-settings" popover>
  <p class="rs-label" id="rs-size-label">Cỡ chữ</p>
  <div class="rs-row" role="group" aria-labelledby="rs-size-label">
    <button class="rs-btn" type="button" data-size="-1" aria-label="Giảm cỡ chữ">A−</button>
    <output id="rs-size" aria-live="polite"></output>
    <button class="rs-btn" type="button" data-size="1" aria-label="Tăng cỡ chữ">A+</button>
  </div>
  <p class="rs-label" id="rs-theme-label">Nền</p>
  <div class="rs-row" role="group" aria-labelledby="rs-theme-label">
    <button class="rs-btn" type="button" data-dark="false">${icon('sun')} Sáng</button>
    <button class="rs-btn" type="button" data-dark="true">${icon('moon')} Tối</button>
  </div>
</div>
<article class="prose" id="prose">
  <h1>${esc(ch.label)}</h1>
  <p class="prose-meta"><a href="${detailUrl(c)}">${esc(c.title)}</a> · ${esc(c.author)} · ${fmtDate(ch.date)}</p>
  ${paras.map(p => `<p>${esc(p)}</p>`).join('')}
</article>
<p class="reader-note">Nội dung chương là văn bản minh họa cho bản giao diện.</p>
<nav class="reader-end" aria-label="Điều hướng chương">
  <p class="end-label">${next ? `Hết ${esc(short.toLowerCase())}` : 'Bạn đã đọc đến chương mới nhất.'}</p>
  ${navBtn(prev, 'prev')}
  ${select('chapter-bottom')}
  ${navBtn(next, 'next')}
</nav>`;

    const prose = $('#prose');
    const applyPrefs = () => {
      prose.style.setProperty('--read-size', `${prefs.size}px`);
      $('#rs-size').textContent = `${prefs.size}px`;
      $('[data-size="-1"]').disabled = prefs.size === SIZES[0];
      $('[data-size="1"]').disabled = prefs.size === SIZES.at(-1);
      syncTheme();
      store.set('ba:reader', prefs);
    };
    applyPrefs();
    $('#read-settings').addEventListener('click', e => {
      const size = e.target.closest('[data-size]');
      const theme = e.target.closest('[data-dark]');
      if (size) prefs.size = SIZES[Math.min(Math.max(SIZES.indexOf(prefs.size) + Number(size.dataset.size), 0), SIZES.length - 1)];
      if (theme) setTheme(theme.dataset.dark === 'true');
      if (size) applyPrefs();
    });

    $$('[data-chapter-select]').forEach(s => s.addEventListener('change', () => { location.href = readUrl(c, s.value); }));
    document.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, select, textarea, dialog, [popover]')) return;
      if (e.key === 'ArrowLeft' && prev) location.href = prev;
      if (e.key === 'ArrowRight' && next) location.href = next;
    });

    const bar = $('#reader-bar'), progress = $('#reader-progress');
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      bar.classList.toggle('is-hidden', y > lastY && y > 240);
      lastY = y;
      const top = prose.getBoundingClientRect().top + y;
      const p = Math.min(1, Math.max(0, (y + innerHeight - top) / prose.offsetHeight));
      progress.style.transform = `scaleX(${p.toFixed(3)})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
  }

  renderChrome();
  ({ list: renderList, detail: renderDetail, read: renderRead })[page]?.();
})();
