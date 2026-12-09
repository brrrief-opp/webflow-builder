// Где запускать: вкладка Designer; только по правилам раздела «Сборка через вставку из буфера»
// Вызов: __prepPaste(data)   // data — объект @webflow/XscpData
// Возвращает: строку-подсказку; дальше настоящие ctrl+c и ctrl+v
// Правила и разбор находок — references/browser.md

window.__arm = json => { const h = e => { e.clipboardData.setData('application/json', JSON.stringify(json));
  e.preventDefault(); e.stopImmediatePropagation(); window.removeEventListener('copy', h, true); };
  window.addEventListener('copy', h, true); };
// служебное поле: ctrl+c в нём не перехватывает Designer
window.__prepPaste = data => {
  let ta = document.getElementById('__cliparea'); if (!ta) { ta = document.createElement('textarea'); ta.id = '__cliparea';
    ta.style.cssText = 'position:fixed;left:500px;top:300px;width:40px;height:20px;z-index:99999;opacity:0.01'; document.body.appendChild(ta); }
  ta.value = 'x'; __arm(data); ta.focus(); ta.select(); return 'готово: нажми настоящий ctrl+c';
};
// → __prepPaste(data) → настоящий ctrl+c → document.getElementById('__cliparea').blur() → выделить место вставки в Navigator → ctrl+v
