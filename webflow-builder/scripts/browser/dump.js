// Где запускать: любая вкладка (Designer или опубликованный webflow.io) — первым, до остальных скриптов
// Вызов: __dump(текст) — кладёт текст в скрытый #__dump; затем прочитай текст страницы
// Возвращает: длину текста
// Правила и разбор находок — references/browser.md

window.__dump = s => { let p = document.getElementById('__dump');
  if (!p) { p = document.createElement('article'); p.id = '__dump';
    p.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;z-index:-1';
    document.body.appendChild(p); }
  p.innerHTML = ''; const pre = document.createElement('pre'); pre.textContent = s; p.appendChild(pre); return s.length; };
