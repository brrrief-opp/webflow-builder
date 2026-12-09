// Где запускать: вкладка live-домена после переключения, после dump.js
// Вызов: __dump(await __checkRedirects([['/old-page', '/new-page'] /* … вся карта */]))
// Возвращает: строку на каждую пару: ok / НЕТ РЕДИРЕКТА / ведёт не туда / конечная страница не 200
// Правила и разбор находок — references/browser.md

window.__checkRedirects = async pairs => {
  const out = [];
  for (const [from, to] of pairs) {
    const m = await fetch(from, { redirect: 'manual' });
    const f = await fetch(from);
    const final = new URL(f.url).pathname;
    const ok = m.type === 'opaqueredirect' && f.status === 200 && final === to;
    out.push(from + ' → ' + final + ' (' + f.status + ')' + (ok ? ' ok' : m.type !== 'opaqueredirect' ? ' НЕТ РЕДИРЕКТА' : final !== to ? ' ведёт не туда, ждали ' + to : ' конечная страница не 200'));
  }
  return out.join('\n');
};
