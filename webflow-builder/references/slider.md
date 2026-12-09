# Слайдер (Splide)

Слайдеры и карусели (отзывы, логотипы, карточки) делаются на [Splide](https://splidejs.com): лёгкая библиотека без зависимостей, с управлением с клавиатуры и aria-разметкой. Только если слайдер есть в макете или его попросил владелец.

## Готовый блок

В Brrrief Starter на главной — рабочая секция «Отзывы» со слайдером. Новый слайдер начинается с её копии: скопируй секцию (или `testimonials-slider` целиком), переименуй классы блока под свой (`testimonials` → `cases` и т.д.) и замени карточку.

```
section.section #testimonials
└─ container-main > padding-main
   └─ testimonials                      ← flex column, gap 3rem
      ├─ testimonials-head              ← section-label + h2
      └─ testimonials-slider [data-slider]
         └─ splide__track
            └─ splide__list
               └─ splide__slide ×N
                  └─ testimonial-card   ← фон Colors/surface, Sizes/radius-medium, height 100%
                     ├─ testimonial-card-text    ← Blockquote (отзывы — в Quote), Typography/text-20
                     └─ testimonial-card-author
                        ├─ testimonial-card-title  ← имя
                        └─ testimonial-card-label  ← должность, Colors/muted
```

Карточки в слайдере одной высоты: у слайдов Splide растягивает их по высоте ряда, у карточки `height: 100%`.

## Структура

- `splide__track`, `splide__list`, `splide__slide` — родные классы библиотеки (`naming.md`). Своих стилей у них нет, кроме общего embed: оформление слайда — классом карточки внутри.
- Корень — класс блока с окончанием `-slider` и атрибут `data-slider`. Класс `splide` в Designer не ставится: скрипт находит слайдер по атрибуту и сам добавляет ему `splide` перед запуском.
- **CMS-слайдер:** `splide__track` ставится на Collection List Wrapper, `splide__list` — на Collection List, `splide__slide` — на Collection Item (вместо `<блок>-list-wrapper` / `-list` / `-item`).
- Hover у карточки внутри слайда — только если она ссылка (`interactions.md`).

## Настройки

Атрибут `data-slider` на корне (Settings → Custom attributes):

- **пусто** — настройки по умолчанию: 3 слайда на десктопе, 2 на 991, 1 на 767; gap 1.5rem (на 767 — 1rem); стрелки есть, точек нет;
- **JSON** — свои настройки поверх стандартных: `{"perPage":4,"gap":"2rem","pagination":true}`. `breakpoints` сливаются со стандартными по ключам (`{"breakpoints":{"479":{"perPage":1}}}`). Все опции — в документации Splide.

Gap и число слайдов — по макету; значения в rem.

## Код

- **Скрипт** — `scripts/site/slider.html`, Site settings → Custom code → Footer code. Грузит Splide 4.1.4 с jsDelivr только на страницах, где есть `[data-slider]`; на остальных ничего не загружается.
- **Стили** — `scripts/site/slider-styles.html`, отдельный Code Embed «слайдер» в компоненте `global-styles`. В нём: раскладка слайдов в ряд до запуска и на холсте Designer, стрелки и точки (их создаёт скрипт, в Designer их нет — поэтому стили в embed, цвета из Variables), hover только на устройствах с курсором шире 767.
- Если на сайте после правок не осталось ни одного слайдера, классы `splide__*` удалит Clean up — это нормально: при следующем слайдере их принесёт копия блока из Starter.

## Проверка на webflow.io

- Стрелки листают, крайние стрелки неактивны; с клавиатуры: Tab доходит до стрелок, Enter листает.
- На 991 и 767 — нужное число слайдов; горизонтального скролла нет (`overflow.js`).
- В консоли нет ошибок; на страницах без слайдера Splide не загружается.

**Ограничение:** слайдер внутри списка с AJAX-пагинацией после подгрузки страницы не пересоздаётся.
