// Где запускать: вкладка Designer, открытая страница
// Вызов: __textDivs()
// Возвращает: строку «Div Block с текстом: класс ×N» или «Div Block с текстом нет»
// Правила и разбор находок — references/browser.md

window.__textDivs = () => {
  const st = window._webflow.state, js = x => x && x.toJS ? x.toJS() : x;
  const sbs = (js(st.StyleBlockStore).styleBlocks) || {};
  const nameOf = id => (sbs[id] || Object.values(sbs).find(b => b && b._id === id) || {}).name || '?';
  const hits = new Map(), seen = new Set();
  const walk = n => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(walk);
    if (n.type === 'Element' && n.val && Array.isArray(n.val.type) && n.val.type[1] === 'Block' && !seen.has(n.val.id)) {
      seen.add(n.val.id); const v = n.val.data?.val || {}; const kids = Array.isArray(v.children?.val) ? v.children.val : [];
      // текст внутри — дочерний элемент типа ['Basic', 'String']
      const text = kids.some(k => k?.val?.type?.[1] === 'String' && String(k.val.data?.val || '').trim());
      if (v.text?.val !== true && text) { const c = (v.styleBlockIds?.val || []).map(x => nameOf(x.val)).join('.') || '(без класса)'; hits.set(c, (hits.get(c) || 0) + 1); } }
    Object.values(n).forEach(walk); };
  walk(js(st.DesignerStore));
  return hits.size ? 'Div Block с текстом: ' + [...hits].map(([k, v]) => k + ' ×' + v).join(', ') : 'Div Block с текстом нет';
};
