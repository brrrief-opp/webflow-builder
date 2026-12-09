# Изменения

## v46 — 2026-12-10

- `checklist.md`: у каждого из 116 пунктов — метка проверки: `AUTO: <скрипт>`, `AUTO: MCP`, `VISUAL`, `MANUAL`, `OWNER`. Результат `PASS` / `FAIL` / `BLOCKED` / `N/A` (у двух последних — с причиной) и доказательство у каждого пункта; шаблон отчёта со сводкой сверху.
- `SKILL.md`, шаг 10: отчёт по шаблону из `checklist.md`.

## v45 — 2026-12-10

- `SKILL.md` сокращён примерно в 2 раза (с ~2200 до ~1000 слов): жёсткие правила — по одной строке со ссылкой на справочник, без повторов hover, SEO и Utility; работа через браузер — ссылкой на `browser.md`. Подробности остались в references.
- Шаг 0 нового сайта — дубликат Brrrief Starter; шаги про Variables и глобальные стили — заполнение значений. Starter убран из «Запланировано».
- Список скриптов убран; правило: проект из Starter — `scripts/site/` не читать. В таблице справочников — конкретные условия, когда открывать файл.

## v44 — 2026-12-10

- Иконка «+» аккордеона — SVG в Code Embed вместо двух div-линий: на холсте Designer линии выглядели как чёрный квадрат. Классы `faq-icon-line` и `is-vertical` удалены (Starter и `accordion.md`).

## v43 — 2026-12-10

- Аккордеон «Вопросы и ответы»: `references/accordion.md`, `scripts/site/accordion.html` (Footer code), `scripts/site/accordion-styles.html` (embed в `global-styles`). Атрибуты `data-accordion`, `-item`, `-toggle`, `-panel`, `-icon`, `-open`; вопрос — `<button>`, анимация высоты на CSS, закрытые ответы `inert`.
- В Brrrief Starter на главной — рабочая секция `#faq` с классами `faq`, `faq-head`, `faq-list`, `faq-item`, `faq-question`, `faq-icon`, `faq-answer-inner`, `faq-answer-text`.
- `naming.md`: `data-accordion`. `checklist.md`: пункт про FAQ вместо Dropdown/Tabs; в пункте про слайдер — ссылка на готовый блок вместо страницы Utility.

## v42 — 2026-12-10

- В Brrrief Starter на главной — рабочая секция «Отзывы» со слайдером Splide и названными классами (`testimonials`, `testimonials-slider`, `testimonial-card` и элементы). `slider.md`: раздел «Готовый блок» — новый слайдер начинается с копии этой секции.
- `slider-styles.html`: до запуска Splide и на холсте Designer слайды имеют ширину и gap настроек по умолчанию (3 / 2 / 1).

## v41 — 2026-12-10

- Слайдер на Splide: `references/slider.md` (структура, настройки через `data-slider`, проверка), `scripts/site/slider.html` (Footer code; Splide 4.1.4 грузится с jsDelivr только на страницах со слайдером), `scripts/site/slider-styles.html` (embed в `global-styles`).
- `naming.md`: окончание `-slider`, атрибут `data-slider`. В `SKILL.md` и `checklist.md` — ссылки и пункт проверки.
- Проверено на brrrief-starter.webflow.io: стрелки, точки, JSON-настройки, на страницах без слайдера Splide не грузится.

## v40 — 2026-12-09

- Скрипты вынесены из справочников в отдельные файлы: `scripts/browser/` (9 проверок для агента) и `scripts/site/` (6 фрагментов кода для Webflow). Код перенесён без изменений; в начале каждого файла — где запускать или куда вставлять.
- В справочниках вместо блоков кода — ссылки на файлы; справочники стали легче примерно на 29 КБ.
- `clipboard-paste.js`: подготовка служебного поля обёрнута в функцию `__prepPaste(data)`, порядок действий прежний.
- В `SKILL.md` добавлен раздел «Скрипты»: файлы выполняются и вставляются целиком, без перепечатки по памяти.

## v39 — 2026-12-09

Исходная версия в репозитории. Проверена на skill-test-landing 9 декабря 2026: оценка около 8,5 из 10. Найденные пробелы — в задаче ENG-02.
