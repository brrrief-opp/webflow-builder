// Где запускать: вкладка опубликованного webflow.io со страницей формы (заявка не отправляется)
// Вызов: выполнить файл целиком; потом перезагрузить страницу
// Возвращает: в консоли min-height и высоту формы; сообщение показано вместо формы
// Правила и разбор находок — references/forms.md, «Сообщение об успехе»

// 1. Скрипт: копия формы получает событие submit, которое не уходит обработчику Webflow, — заявка не отправляется
const w = document.querySelector('.w-form'), clone = w.cloneNode(true);
clone.style.cssText = 'position:absolute;left:-9999px;width:' + w.offsetWidth + 'px';
w.after(clone);
clone.querySelector('form').dispatchEvent(new Event('submit', { bubbles: false, cancelable: true }));
console.log('min-height:', clone.querySelector('.w-form-done').style.minHeight, 'форма:', clone.querySelector('form').offsetHeight);
clone.remove();
// 2. Вид: показать сообщение вместо формы, как это делает Webflow (после проверки — перезагрузить страницу)
const f = w.querySelector('form'), d = w.querySelector('.w-form-done');
d.style.minHeight = f.offsetHeight + 'px'; f.style.display = 'none'; d.style.display = 'block';
