# Повторний статичний огляд проєкту

Перевірено актуальні CSS, JavaScript, HTML partials, конфігурацію, маніфест та текстову документацію. Нижче наведено лише проблеми, які залишилися, з прикладами виправлення. Файли застосунку не змінювалися. Номери рядків можуть зміститися після редагування. Збірку та лінтери не запускав.

## 1. Зображення й `srcset`

### `<source>` поза `<picture>`

У цих файлах `<source>` усе ще стоїть без `<picture>`, тому браузер не використовує його `srcset`:

- `src/partials/sections/hero.html`, рядок 13;
- `src/partials/sections/works.html`, рядки 12, 28, 43, 59, 75, 91;
- `src/partials/sections/materials.html`, рядки 7, 29, 51, 73, 95;
- `src/partials/sections/principles.html`, рядок 33.

Для варіантів тієї самої картинки у 1x і 2x окремий `<source>` не потрібен. Достатньо `srcset` на `<img>`.

**Приклад для `works.html`:**

```html
<div class="img-wrapper">
  <img
    src="/src/images/portfolio/portfolio1.jpg"
    srcset="
      /src/images/portfolio/portfolio1.jpg 1x,
      /src/images/portfolio/portfolio1@2x.jpg 2x
    "
    alt="Man walking down a narrow street wearing an embroidered bomber jacket"
    width="634"
    height="356"
  />
</div>
```

У hero також потрібно додати `2x` до другого кандидата. Для вибору між форматами (наприклад WebP та JPEG) використовуйте `<picture>`.

### У контактному зображенні вказаний відсутній WebP

**`src/partials/sections/contact.html`, рядки 46–49**

`<source type="image/webp">` посилається на `contact.webp`, якого немає в `src/images/contact/`. Другий кандидат — JPEG, хоча `type` оголошено як WebP.

**Варіант із наявними JPEG-файлами:**

```html
<img
  class="contact-img"
  src="/src/images/contact/contact.jpg"
  srcset="
    /src/images/contact/contact.jpg 1x,
    /src/images/contact/contact@2x.jpg 2x
  "
  width="616"
  height="734"
  alt="Open sketchbook with clothing design drawings on a table surrounded by fabric swatches, measuring tape, and pens"
/>
```

Якщо потрібен WebP, спочатку додайте відповідні `.webp` файли, а в `<source type="image/webp">` перелічуйте тільки WebP-кандидати.

## 2. Надсилання контактної форми

**`src/partials/sections/contact.html`, рядок 10**

У форми є `method="post"` і `novalidate`, але немає `action` та JS-обробника. Вона не має визначеного endpoint, а `novalidate` вимикає браузерну перевірку `required`, `type="email"` і `pattern`.

**Якщо є серверний endpoint, приклад:**

```html
<form class="contact-form" action="/api/contact" method="post">
```

Приберіть `novalidate`, якщо перевірку має виконувати браузер. Якщо потрібна власна перевірка, залиште `novalidate` лише разом із JS-обробником, який перевіряє поля, показує помилки й надсилає дані.

## 3. Шляхи в маніфесті та розгортання в підпапці

### Іконки manifest

**`public/favicon/site.webmanifest`**

Маніфест знаходиться у `public/favicon/`, але `src` іконок починаються з `/android-chrome-...`. Так браузер шукає файли в корені сайту, а не поряд із маніфестом.

**Приклад виправлення:**

```json
{
  "icons": [
    {
      "src": "android-chrome-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "android-chrome-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

### Абсолютні URL у HTML

**`vite.config.js`, рядок 9; `index.html`, рядки 12–15; partials із `href="/icons/sprite.svg#..."`**

`base` встановлений у `./`, але частина посилань починається з `/`. На GitHub Pages у підпапці вони можуть вказувати на корінь домену, а не на корінь застосунку.

**Приклад для сторінки, розміщеної в корені збірки:**

```html
<link rel="manifest" href="./favicon/site.webmanifest" />
<use href="./icons/sprite.svg#logo"></use>
```

Використайте однакову стратегію для всіх посилань на `public/` і перевірте URL у готовому `dist/` при розгортанні саме в підпапці. У manifest залишайте шляхи відносними до його директорії.

## 4. Мобільне меню

**`src/css/components/mobile-menu.css`, рядки 13–22**

Під час закриття `visibility: hidden` застосовується відразу після зняття `.is-open`, тому `transform` не встигає анімувати зникнення меню.

**Приклад CSS із затримкою приховування лише під час закриття:**

```css
.mobile-menu {
  visibility: hidden;
  transform: translateX(100%);
  transition:
    transform var(--transition),
    visibility 0s linear 300ms;
}

.mobile-menu.is-open {
  visibility: visible;
  transform: translateX(0);
  transition:
    transform var(--transition),
    visibility 0s;
}
```

Перевірте, що затримка `300ms` збігається з тривалістю `--transition`.

## 5. Фокус і доступність

### Недосяжний фокусний стан процесу

**`src/css/sections/process.css`, рядок 29**

`.process-item` — це `<li>`, який не фокусується. Отже, `.process-item:focus` не спрацьовує.

**Якщо елемент не інтерактивний, спростіть правило:**

```css
.process-item:hover .process-number {
  color: var(--gray-400);
}
```

Якщо в майбутньому всередині кроку з'явиться посилання або кнопка, використовуйте `:focus-within`.

### Мова підпису кнопки закриття меню

**`src/partials/global/mobile-menu.html`, рядок 20**

Сторінка має `lang="en"`, а `aria-label` кнопки написаний українською. Через це screen reader може вимовляти назву неправильно.

**Приклад:**

```html
aria-label="Close menu"
```

### Мова навігації футера

У `src/partials/global/footer.html`, рядок 16, футер має ту саму назву landmark, що й хедер — `Main navigation`. Зробіть її відмінною, наприклад `aria-label="Footer navigation"`, щоб користувачі screen reader могли розрізнити два блоки.

## 6. Дублювання стилів кнопки соцмережі

**`src/css/components/buttons.css`, рядки 167–181; `src/css/layout/footer.css`, рядки 39–53**

Стилі `.footer-social-link` і hover/focus стан повторені в обох файлах. Залиште одне визначення. Якщо домовленість про стилі кнопок — у `buttons.css`, залиште там:

```css
.footer-social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--black);
  background-color: transparent;
  transition: var(--transition);
  transition-property: background-color, color;
}

.footer-social-link:hover,
.footer-social-link:focus-visible {
  color: var(--white);
  background-color: var(--black);
}
```

Тоді видаліть цей самий блок із `footer.css`, залишивши там тільки розкладку футера.

## 7. Повторення та загальні правила CSS

### Повторний блок списку матеріалів

**`src/css/sections/materials.css`, рядки 36, 64**

Блок `.materials-list` на 1440 px повторює `flex-direction`, `flex-wrap` і `gap`, задані на 768 px. Якщо на 1440 px список не має іншої поведінки, видаліть повторний блок.

### Надто широкий селектор посилань

**`src/css/base/base.css`, рядок 49**

`li a` змінює кожне посилання у будь-якому списку. Обмежте правило навігацією:

```css
.nav-list a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100%;
}
```

### Невикористана змінна

**`src/css/base/variables.css`, рядок 56**

`--lh-scale` не використовується активними правилами. Видаліть її, якщо вона не потрібна майбутньому дизайну. `--fs-steps` використовується в `principles.css`, тож його прибирати не треба.

## 8. Назви класів і документація

- **`src/partials/sections/works.html`:** `.works-foto` — імовірна описка; можна перейменувати на `.works-photo` та синхронно змінити CSS.
- **`src/partials/sections/testimonials.html`:** `.testimonials-autor` → `.testimonials-author`.
- **`src/partials/sections/contact.html`:** `.contact-texteria` → `.contact-textarea`.
- **`src/partials/global/footer.html`, рядок 65:** перевірте copyright-рік `2027`; якщо він не задуманий заздалегідь, використайте актуальний рік або вставляйте його динамічно.
- **`README.md`, рядки 3, 20:** замініть “My Vite” на назву проєкту та приберіть застарілу згадку `modal`; додайте актуальні команди запуску/збірки.

## Що вже виправлено в поточній версії

- Мова документа тепер `lang="en"`.
- Поля в HTML отримали класи `form-input`, CSS має валідний `var(--black)`, а шаблон імені дозволяє пробіли та дефіси.
- Зайвий текст після поля імені прибраний.
- У мобільному меню додано обмеження клавіатурного фокуса; старий `is-hidden` прибраний.
- Порожній `scroll-buttons.js` та його імпорт прибрані.
- Підпис соцмережі виправлено на `YouTube`.
- Шляхи до шрифтів оновлено на `/fonts/...`; файли лежать у `public/fonts/`.

Збірку після цих змін не запускав, тому остаточно перевірте CSS та URL у браузері й у зібраному `dist/`.
