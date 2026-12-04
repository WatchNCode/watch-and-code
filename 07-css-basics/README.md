# 07: CSS من الصفر (نفس الصفحة الشخصية)

نفس الصفحة بتاعة [فيديو HTML](../06-html-basics)، بعد ما كتبنا لها CSS: كروت، وFlexbox، وGrid، وبتظبط نفسها على الموبايل.

**الشرح:** [الفيديو على يوتيوب](https://www.youtube.com/@WatchNdCode)

## اللي هتتعلمه
- `link`: نربط ملف `style.css` بالصفحة.
- شكل أي قاعدة: `selector { property: value; }`.
- يعني إيه cascading (القاعدة اللي بعد التانية بتكسب)، والـ default styles بتاعة المتصفح، والـ inheritance (العنصر بياخد صفات أبوه).
- الألوان بالـ hex و `rgba`، و `font-family` و `line-height`.
- الـ box model: `padding` و `border` و `margin`، و `max-width` مع `margin: 0 auto`.
- Flexbox: `display: flex` و `flex-direction` و `align-items` و `flex-wrap` و `gap`.
- `border-radius` و `box-shadow`.
- selectors: عنصر (`h1`)، وجوه عنصر (`ul li`)، واتنين مع بعض (`input, textarea`)، و class (`.contact`).
- Grid: `display: grid` و `grid-template-columns` و `grid-column: 1 / -1`.
- Responsive: `meta viewport` و `@media (max-width: 600px)`.

## تشغّلها إزاي
افتح الفولدر في VS Code، وشغّل `index.html` بإضافة **Live Server**.

## التحدي
خلّي لون اللينك يتغيّر لما الماوس يقف عليه (دوّر على `:hover`).
حط الكود بتاعك في كومنتات الفيديو.
