// Где запускать: вкладка Designer (https://<slug>.design.webflow.com/), после dump.js
// Вызов: __dump(__tree())
// Возвращает: дерево элементов холста с классами; одинаковые соседи схлопнуты в ×N
// Правила и разбор находок — references/browser.md

window.__tree = () => { const d = document.getElementById('site-iframe-next').contentDocument;
  const skip = ['SCRIPT','STYLE','LINK','META','NOSCRIPT','IFRAME','BR','PATH','SVG','G'];
  const sig = c => c.tagName + '|' + c.className;
  const line = (c, dep) => { const cls = [...c.classList].filter(x => !x.startsWith('w-mod') && !x.startsWith('wf-'))
      .map(x => x.startsWith('w-variant') ? 'VAR' : x).join('.');
    const txt = !c.children.length && c.textContent.trim() ? ' "' + c.textContent.trim().slice(0, 30) + '"' : '';
    return '·'.repeat(dep) + c.tagName.toLowerCase() + (cls ? '.' + cls : '') + txt; };
  const walk = (el, dep) => { let out = ''; const ch = [...el.children].filter(c => !skip.includes(c.tagName.toUpperCase()));
    for (let i = 0; i < ch.length; i++) { let n = 1; while (i + n < ch.length && sig(ch[i + n]) === sig(ch[i])) n++;
      out += line(ch[i], dep) + (n > 1 ? '  ×' + n : '') + '\n' + walk(ch[i], dep + 1); i += n - 1; } return out; };
  return walk(d.body, 0); };
