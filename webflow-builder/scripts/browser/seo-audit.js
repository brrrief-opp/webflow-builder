// Где запускать: вкладка опубликованного https://<slug>.webflow.io/ (или live-домена), после dump.js
// Вызов: __dump(await __seoAudit())   // больше 300 страниц — __seoAudit(1000)
// Возвращает: отчёт по страницам: title, description, OG, canonical, h1, шаблонный текст, ссылки, сироты
// Правила и разбор находок — references/browser.md

window.__seoAudit = async (max = 300) => {
  // страницы — из sitemap; на webflow.io его обычно нет, тогда обход по внутренним ссылкам от главной
  const sm = await fetch('/sitemap.xml');
  let paths = sm.ok ? [...(await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname) : [];
  const crawl = !paths.length; if (crawl) paths = ['/'];
  const rows = [], linked = new Map(); // адрес → страницы, на которых стоит ссылка на него
  for (let i = 0; i < paths.length && i < max; i++) {
    const path = paths[i];
    const r = await fetch(path); const d = new DOMParser().parseFromString(await r.text(), 'text/html');
    const links = { empty: 0, hash: 0, abs: new Set(), contact: new Set(), anchors: new Set() };
    d.querySelectorAll('a[href]').forEach(a => { const raw = a.getAttribute('href').trim();
      if (!raw) { links.empty++; return; }
      if (raw === '#') { links.hash++; return; }
      if (/^tel:/i.test(raw)) { if (!/^tel:\+?\d+$/i.test(raw)) links.contact.add(raw); return; }
      if (/^mailto:/i.test(raw)) { if (!/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(raw.split('?')[0])) links.contact.add(raw); return; }
      let u; try { u = new URL(raw, location.origin + path); } catch (e) { links.contact.add(raw); return; }
      // абсолютная ссылка на webflow.io внутри сайта — после переключения домена поведёт на старый адрес
      if (/^https?:/i.test(raw) && u.hostname.endsWith('.webflow.io')) links.abs.add(raw);
      if (u.origin !== location.origin || /\.[a-z0-9]{2,4}$/i.test(u.pathname)) return;
      if (u.pathname === path) { // якорь на этой же странице должен существовать
        if (u.hash.length > 1 && !d.getElementById(decodeURIComponent(u.hash.slice(1)))) links.anchors.add(u.hash); return; }
      if (u.search) return; // страницы с параметрами (пагинация ?…_page=2) не обходим: адреса с параметрами блокируют вывод отчёта в Claude in Chrome
      if (!linked.has(u.pathname)) linked.set(u.pathname, new Set()); linked.get(u.pathname).add(path);
      if (crawl && !paths.includes(u.pathname)) paths.push(u.pathname); });
    const meta = n => (d.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute('content') || '').trim();
    const hs = [...d.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1]);
    // hero-картинка — картинка в первой секции main (header или section), а не первая картинка где угодно
    const first = d.querySelector('main > header, main > section, main > div > header, main > div > section');
    const hero = first && first.querySelector('img');
    // шаблонный текст Webflow и lorem ipsum (в том числе в скрытых сообщениях форм)
    const filler = new Set();
    const EXACT = ['Heading', 'Button Text', 'Text Link', 'List Item', 'Block Quote', 'Field Label', 'Checkbox', 'Radio', 'Link'];
    const PART = [/lorem ipsum/i, /This is some text inside of a div block/i, /Thank you! Your submission has been received/i,
      /Oops! Something went wrong while submitting/i, /No items found/i];
    d.querySelectorAll('body *:not(script):not(style)').forEach(el => {
      if (el.children.length) return; const t = el.textContent.trim().replace(/\s+/g, ' ');
      if (!t) return;
      if (EXACT.includes(t)) filler.add('«' + t + '» (' + el.tagName.toLowerCase() + (el.classList[0] ? '.' + el.classList[0] : '') + ')');
      else { const m = PART.find(rx => rx.test(t)); if (m) filler.add('«' + t.slice(0, 40) + '…»'); } });
    d.querySelectorAll('input[type="submit"]').forEach(b => {
      if (b.value === 'Submit') filler.add('кнопка формы «Submit»');
      if (b.dataset.wait === 'Please wait...') filler.add('Waiting text «Please wait...»'); });
    rows.push({ filler, path, status: r.redirected ? 'редирект' : r.status, links, lang: d.documentElement.getAttribute('lang') || '', title: d.title.trim(), desc: meta('description'), og: !!meta('og:image'),
      canonical: !!d.querySelector('link[rel="canonical"]'), robots: meta('robots'),
      h1: hs.filter(l => l === 1).length, skips: hs.filter((l, i) => i > 0 && l - hs[i - 1] > 1).length,
      hreflang: d.querySelectorAll('link[hreflang]').length, heroLazy: hero?.getAttribute('loading') === 'lazy' });
  }
  const dup = k => { const m = {}; rows.forEach(x => x[k] && (m[x[k]] = (m[x[k]] || 0) + 1)); return v => v && m[v] > 1; };
  const dupT = dup('title'), dupD = dup('desc');
  const out = rows.map(x => { const p = [];
    if (x.status !== 200) p.push('status ' + x.status);
    if (!x.lang) p.push('нет lang');
    if (!x.title) p.push('title пустой'); else if (x.title.length > 60) p.push('title ' + x.title.length + ' симв.');
    if (dupT(x.title)) p.push('title повторяется');
    if (!x.desc) p.push('description пустой'); else if (x.desc.length < 140 || x.desc.length > 160) p.push('description ' + x.desc.length + ' симв.');
    if (dupD(x.desc)) p.push('description повторяется');
    if (!x.og) p.push('нет og:image'); if (!x.canonical) p.push('нет canonical');
    if (/noindex/.test(x.robots)) p.push('noindex — проверить, что намеренно');
    if (x.h1 !== 1) p.push('h1: ' + x.h1); if (x.skips) p.push('пропуски уровней заголовков: ' + x.skips);
    if (x.heroLazy) p.push('hero-картинка lazy');
    if (x.filler.size) p.push('шаблонный текст: ' + [...x.filler].join(', '));
    const l = x.links;
    if (l.empty) p.push('пустых ссылок: ' + l.empty);
    if (l.hash) p.push('ссылок href="#": ' + l.hash);
    if (l.abs.size) p.push('абсолютные ссылки на webflow.io: ' + [...l.abs].join(', '));
    if (l.contact.size) p.push('ошибка формата в mailto/tel: ' + [...l.contact].join(', '));
    if (l.anchors.size) p.push('нет элемента для якоря: ' + [...l.anchors].join(', '));
    return x.path + ' — ' + (p.length ? p.join('; ') : 'ok') + (x.hreflang ? ' [hreflang: ' + x.hreflang + ']' : ''); });
  const langs = [...new Set(rows.map(x => x.lang).filter(Boolean))].join(', ') || '—';
  // страницы-сироты: есть в sitemap, но ни одна проверенная страница на них не ссылается
  const orphans = crawl ? [] : rows.map(x => x.path).filter(p => p !== '/' && !linked.has(p));
  if (orphans.length) out.push('', 'Страницы-сироты (нет входящих ссылок):', ...orphans);
  // битые ссылки: адреса, на которые ссылаются, но которые не отвечают 200 или уводят редиректом
  const status = {}; rows.forEach(x => status[x.path] = x.status);
  const broken = []; let extra = 0;
  for (const [to, from] of linked) {
    if (!(to in status)) { if (extra++ >= max) break;
      const r = await fetch(to, { method: 'HEAD' }); status[to] = r.redirected ? 'редирект' : r.status; }
    if (status[to] !== 200) broken.push(to + ' (' + status[to] + ') ← ' + [...from].slice(0, 5).join(', ') + (from.size > 5 ? ' и ещё ' + (from.size - 5) : ''));
  }
  if (broken.length) out.push('', 'Битые ссылки и ссылки через редирект (адрес (статус) ← где стоит ссылка):', ...broken);
  return 'lang на сайте: ' + langs + ' (сверь с языком контента)\n' + (crawl ? 'Источник: обход ссылок от главной (sitemap нет) — страницы без входящих ссылок не попали\n' : 'Источник: sitemap.xml\n') + out.join('\n');
};
