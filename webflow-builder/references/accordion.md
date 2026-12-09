# Аккордеон (FAQ)

Раскрывающиеся списки: «Вопросы и ответы», условия, характеристики. Свой скрипт без библиотек, ~1 КБ. Dropdown остаётся для меню навигации, Tabs — для вкладок; для «Вопросов и ответов» — только этот аккордеон.

## Готовый блок

В Brrrief Starter на главной — рабочая секция «Вопросы и ответы» (`#faq`). Новый аккордеон начинается с её копии: скопируй секцию (или `faq-list` целиком), при необходимости переименуй классы блока (`faq` → `terms` и т.д.), поменяй тексты, лишние `faq-item` удали, новые — копией соседнего.

```
section.section #faq
└ container-main > padding-main
  └ faq                              flex column, gap 3rem
    ├ faq-head                       section-label + h2
    └ faq-list [data-accordion]      max-width 56rem, нижняя граница
      └ faq-item [data-accordion-item] [data-accordion-open — только у первого, если нужен открытым]
        ├ button.faq-question [data-accordion-toggle] type="button" aria-expanded="false"
        │ ├ span                     текст вопроса
        │ └ faq-icon [data-accordion-icon]
        │   └ Code Embed: SVG «+» (stroke currentColor)
        └ div [data-accordion-panel] без класса
          └ faq-answer-inner         overflow hidden — ровно один дочерний элемент панели
            └ p.faq-answer-text
```

- Вопрос — настоящий `<button>`, не Link Block и не div: так он работает с клавиатуры и читается скринридером. В Designer это DOM Element с тегом `button`. Через MCP `<button>` в `data_whtml_builder` превращается в Link — собирай кнопку через `data_element_builder` (type `DOM`, `dom_tag: button`) или копируй со Starter.
- Ответы — текстом в HTML, не подгружаются скриптом. Без скрипта и на холсте Designer все ответы открыты — их удобно править.
- Hover — только у кнопки вопроса и только на десктопе (`@media (hover: hover) and (min-width: 768px)`), меняет цвет на `--colors--accent`. Строка ответа не реагирует.
- Иконка «+» — SVG в Code Embed внутри `faq-icon`, цвет `currentColor` (берётся у кнопки). Не собирай её из div-линий: на холсте Designer такие линии видны как чёрный квадрат. При открытии `[data-accordion-icon]` поворачивается на 45° и становится «×». Другая иконка — любой элемент с `data-accordion-icon`.

```
<svg viewBox="0 0 20 20" fill="none" aria-hidden="true" style="display:block;width:1.25rem;height:1.25rem"><path d="M10 1v18M1 10h18" stroke="currentColor" stroke-width="2"/></svg>
```
- Если вопросов много и это главная тема страницы — добавь JSON-LD `FAQPage` в настройки страницы с теми же вопросами и ответами.

## Атрибуты

| Атрибут | Где | Что делает |
|---|---|---|
| `data-accordion` | Список (`<блок>-list`) | Корень. Пусто — открыт один пункт; `multiple` — несколько |
| `data-accordion-item` | Пункт | Скрипт ставит ему класс `is-open` |
| `data-accordion-open` | Пункт | Открыт при загрузке |
| `data-accordion-toggle` | `<button>` вопроса | Открывает и закрывает; скрипт ведёт `aria-expanded` и `aria-controls` |
| `data-accordion-panel` | Обёртка ответа | Сворачивается через `grid-template-rows` 0fr → 1fr, закрытая получает `inert` |
| `data-accordion-icon` | Иконка в кнопке | Поворачивается на 45° у открытого пункта |

## Код

- `scripts/site/accordion.html` → Site settings → Custom code → Footer code, после остальных скриптов.
- `scripts/site/accordion-styles.html` → Code Embed «аккордеон» в компоненте `global-styles`.

Анимация высоты — CSS (`grid-template-rows`), без расчёта высоты в JS, поэтому ответы любой длины и переносы на мобильных работают без доработок. `prefers-reduced-motion` выключает анимацию.

## Проверка

- Клик и Enter/Space открывают и закрывают; при `data-accordion` без значения открытие пункта закрывает другие.
- Tab не заходит в закрытые ответы.
- На 767 и 375 нет горизонтального скролла, иконка не сжимается.
