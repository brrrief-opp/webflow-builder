// Где запускать: вкладка опубликованного webflow.io, после dump.js
// Вызов: __dump(await __overflow(['/', '/about']))   // все страницы — из отчёта SEO-аудита
// Возвращает: элементы, которые вылезают за ширину экрана на 991/767/479/375
// Правила и разбор находок — references/browser.md

window.__overflow = async (paths = ['/'], widths = [991, 767, 479, 375]) => {
  const out = [];
  const label = el => el.tagName.toLowerCase() + [...el.classList].filter(c => !c.startsWith('w-mod')).map(c => '.' + c).join('');
  for (const path of paths) for (const w of widths) {
    // страница в iframe нужной ширины: брейкпоинты Webflow срабатывают по ширине iframe
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-10000px;top:0;width:${w}px;height:900px;border:0`;
    document.body.appendChild(f);
    await new Promise(res => { f.onload = res; f.src = path; });
    await new Promise(res => setTimeout(res, 1500)); // время на шрифты и стартовые состояния GSAP
    const d = f.contentDocument, win = f.contentWindow, W = d.documentElement.clientWidth;
    const hits = new Map(); // элемент → { сколько, насколько вылезает }
    const walk = el => { for (const c of el.children) {
      const cs = win.getComputedStyle(c);
      if (cs.display === 'none' || cs.position === 'fixed') continue;
      const over = Math.round(c.getBoundingClientRect().right - W);
      if (over > 1) { const k = label(c), h = hits.get(k) || { n: 0, px: 0 };
        hits.set(k, { n: h.n + 1, px: Math.max(h.px, over) }); continue; } // внутрь не идём: виноват внешний элемент
      if (cs.overflowX !== 'visible') continue; // содержимое обрезано и скролла не даёт
      walk(c); } };
    walk(d.body);
    const masked = ['html', 'body'].filter(t => win.getComputedStyle(d.querySelector(t)).overflowX !== 'visible');
    f.remove();
    if (hits.size) out.push(path + ' @' + w + ': ' + [...hits].map(([k, h]) => k + ' +' + h.px + 'px' + (h.n > 1 ? ' ×' + h.n : '')).join('; ')
      + (masked.length ? ' [на ' + masked.join(', ') + ' стоит overflow-x — скролл может быть скрыт, но ошибка остаётся]' : ''));
  }
  return out.length ? out.join('\n') : 'Горизонтального скролла нет';
};
