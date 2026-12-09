# webflow-builder

Claude-скилл Brrrief: сборка, аудит и рефакторинг сайтов в Webflow по системе владельца — классы, структура DOM, fluid rem, Variables, CMS, формы, SEO. Задача в Brrrief OS — ENG-02.

## Структура

```
webflow-builder/          ← папка скилла (её и упаковывать в .skill)
├─ SKILL.md               ← точка входа: режимы, жёсткие правила, порядок работы
├─ checklist.md           ← финальная проверка и аудит
├─ references/            ← справочники по темам
└─ scripts/
   ├─ browser/            ← проверки, которые агент запускает в браузере
   └─ site/               ← код, который вставляется в Webflow
```

## Как собрать .skill

```bash
zip -r webflow-builder.skill webflow-builder
```

Скилл в разработке и пишется на русском; перевод на английский — после завершения.

## Тестовый сайт

Проверки прогоняются на skill-test-landing (Designer: `skill-test-landing.design.webflow.com`, опубликованный: `skill-test-landing.webflow.io`).
