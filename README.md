# Stitch Clothing Store

Адаптивний односторінковий сайт бренду індивідуального одягу Stitch, створений на базі Vite.

## Про проєкт

Сайт знайомить відвідувачів з філософією бренду, процесом створення одягу, портфоліо робіт,
матеріалами, принципами роботи, відгуками та контактами.

## Технології

- HTML5
- CSS3:
  - Flexbox
  - CSS Custom Properties
  - медіазапити
  - підхід Mobile First
- Vanilla JavaScript
- Vite
- HTML partials через `vite-plugin-html-inject`
- PostCSS і `postcss-sort-media-queries`
- `vite-plugin-full-reload`
- `modern-normalize`
- Stylelint
- gh-pages

## Можливості

- Адаптивна верстка для мобільних і десктопних розмірів екрана.
- Семантична розмітка й ARIA-атрибути.
- Модульні HTML partials для секцій, header, footer і мобільного меню.
- Модульна структура CSS-коду за base, components, layout і sections.
- Мобільне меню з керуванням фокусом та підтримкою клавіші `Escape`.
- Блокування прокрутки сторінки під час відкритого меню.
- Автоматичне закриття меню при переході на десктопну ширину екрана.
- Кнопка прокрутки сторінки до hero-секції.
- Стилі станів наведення та фокуса.
- Зображення для стандартних і Retina-дисплеїв через `srcset`.
- Локальні шрифти WOFF2.
- SVG-спрайт іконок.
- Favicon-набір і Web App Manifest.
- Автоматичне перезавантаження сторінки під час зміни HTML-файлів.

## Секції

- Hero
- Manifesto
- Process
- Latest Creations
- Principles
- Materials
- Testimonials
- Contact

## Структура проєкту

```text
.
├── public/
│   ├── favicon/          # Favicon і Web App Manifest
│   ├── fonts/            # Локальні шрифти WOFF2
│   └── icons/            # SVG-спрайт
├── src/
│   ├── css/
│   │   ├── base/        # Змінні, скидання стилів і шрифти
│   │   ├── components/  # Кнопки, форми, іконки та меню
│   │   ├── layout/      # Header і footer
│   │   ├── sections/    # Стилі секцій сторінки
│   │   └── styles.css   # Точка імпорту CSS-файлів
│   ├── images/          # Зображення сторінки
│   ├── js/
│   │   ├── main.js
│   │   └── components/
│   │       └── mobile-menu.js
│   └── partials/
│       ├── global/      # Header, footer і мобільне меню
│       └── sections/    # Секції односторінкового сайту
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Встановлення

Переконайтеся, що встановлено Node.js.

```bash
npm install
```

## Запуск

```bash
npm run dev
```

Після запуску Vite покаже у терміналі адресу локального сервера, зазвичай
`http://localhost:5173/`.

## Збірка

Створення production-збірки:

```bash
npm run build
```

Готові файли зберігатимуться в директорії `dist`.

Локальний перегляд готової збірки:

```bash
npm run preview
```

## Публікація на GitHub Pages

```bash
npm run deploy
```

Скрипт попередньо запускає production-збірку та публікує вміст директорії `dist`.

## Особливості збірки

- Для готової збірки використовується відносний базовий шлях `./`.
- У production-збірку автоматично знаходяться всі HTML-файли в корені проєкту.
- Директорія `dist` очищується перед кожною збіркою.
- Сторонні бібліотеки з `node_modules` групуються у vendor-файл.
- CSS-медіазапити сортуються у порядку Mobile First.

## Ліцензія

ISC
