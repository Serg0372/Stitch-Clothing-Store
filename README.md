# Stitch Clothing Store

Адаптивний лендинг для бренду індивідуального одягу **Stitch**. Сайт знайомить із філософією бренду, процесом пошиття, портфоліо, матеріалами, принципами роботи та контактами.

- **Live Demo:** [https://serg0372.github.io/Stitch-Clothing-Store/](https://serg0372.github.io/Stitch-Clothing-Store/)
- **Figma:** [Макет: Stitch Clothing Store](https://www.figma.com/design/zwqu6qRyIMYdtzvkULTNfl/x-%E2%9C%85-Done---Stitch--Copy-?t=xuJ8rbAZPRo1spGf-0)

## PageSpeed Insights

| Метрика | Мобільний | Комп'ютер |
| :--- | :---: | :---: |
| Ефективність | 98 | 100 |
| Доступність | 100 | 100 |
| Оптимальні методи | 100 | 100 |
| SEO | 100 | 100 |
| Агентний вебперегляд | 2/2 | 2/2 |

## Стек

- **HTML5 / CSS3** — Mobile First, Flexbox, CSS Custom Properties, `modern-normalize`
- **JavaScript (Vanilla)** — мобільне меню (focus trap, `Escape`, scroll lock) та кнопка повернення догори
- **Збірка та деплой** — Vite (`vite-plugin-html-inject`, `postcss-sort-media-queries`), Stylelint, GitHub Pages

## Особливості реалізації

- Модульна архітектура: HTML-партіали та CSS, розділений на `base`, `components`, `layout`, `sections`.
- Семантична розмітка з урахуванням доступності (ARIA-атрибути, видимі стани `:focus` та `:hover`).
- Оптимізована графіка: `srcset` для Retina-дисплеїв, SVG-спрайт для іконок, локальні шрифти `.woff2`.

## Структура проєкту

```text
├── public/
│   ├── favicon/        # Favicon і Web App Manifest
│   ├── fonts/          # Локальні шрифти WOFF2
│   └── icons/          # SVG-спрайт
├── src/
│   ├── css/            # base, components, layout, sections
│   ├── images/         # Оптимізовані зображення
│   ├── js/             # main.js та компоненти (mobile-menu.js)
│   └── partials/       # global/ (header, footer, menu) та sections/
├── index.html
├── package.json
└── vite.config.js



