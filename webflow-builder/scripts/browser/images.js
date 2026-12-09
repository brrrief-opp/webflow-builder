// Где запускать: вкладка опубликованного webflow.io, после dump.js
// Вызов: __dump(await __images(['/', '/blog']))   // все страницы — из отчёта SEO-аудита
// Возвращает: тяжёлые и слишком большие картинки по страницам и ширинам 1440/375
// Правила и разбор находок — references/browser.md

window.__images = async (paths = ['/'], widths = [1440, 375], maxKB = 300) => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));
  const found = new Map(); // картинка + ширина → находка и страницы
  for (const path of paths) for (const w of widths) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-10000px;top:0;width:${w}px;height:900px;border:0`;
    document.body.appendChild(f);
    await new Promise(res => { f.onload = res; f.src = path; });
    const d = f.contentDocument, win = f.contentWindow;
    // в iframe за пределами экрана lazy-картинки не грузятся даже при прокрутке — переводим их в eager
    d.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
    // докрутить до конца страницы, чтобы загрузились остальные картинки
    for (let y = 0; y < d.documentElement.scrollHeight; y += 700) { win.scrollTo(0, y); await sleep(150); }
    await sleep(1500);
    for (const img of d.querySelectorAll('img')) {
      const src = img.currentSrc || img.src; // currentSrc — вариант из srcset, который браузер выбрал на этой ширине
      if (!src || /\.svg(\?|$)/i.test(src) || !img.complete || !img.naturalWidth) continue;
      const shown = img.getBoundingClientRect().width; if (shown < 2) continue;
      const ratio = img.naturalWidth / Math.ceil(shown * 2); // ×2 — запас на ретину
      let kb = 0; const e = win.performance.getEntriesByName(src)[0];
      if (e) kb = Math.round((e.encodedBodySize || e.transferSize) / 1024);
      if (!kb) try { const r = await fetch(src, { method: 'HEAD' }); kb = Math.round(+r.headers.get('content-length') / 1024); } catch (err) {}
      const fmt = ((src.split('?')[0].match(/\.(\w+)$/) || [])[1] || '').toLowerCase();
      const p = [];
      if (ratio >= 1.5) p.push(img.naturalWidth + 'px при показе ' + Math.round(shown) + 'px — в ' + ratio.toFixed(1) + ' раза больше нужного');
      if (kb > maxKB) p.push(kb + ' КБ');
      if (['jpg', 'jpeg', 'png'].includes(fmt) && kb > 100) p.push(fmt + ' — можно в WebP');
      if (!p.length) continue;
      const key = src + ' @' + w;
      if (!found.has(key)) found.set(key, { name: decodeURIComponent(src.split('?')[0].split('/').pop()), w, p, pages: new Set() });
      found.get(key).pages.add(path);
    }
    f.remove();
  }
  return found.size ? [...found.values()].map(x => x.name + ' @' + x.w + ': ' + x.p.join('; ') + ' ← ' + [...x.pages].join(', ')).join('\n')
    : 'Тяжёлых и слишком больших картинок нет';
};
