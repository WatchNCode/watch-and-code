# 09: أول تطبيق React من الصفر (Vite)

نفس الصفحة الشخصية بتاعة [فيديو JavaScript](../08-js-basics)، بس اتبنت من جديد بـ React و Vite، ومقسومة لخمس components.

**الشرح:** [الفيديو على يوتيوب](https://youtu.be/giSGDwmn0ig)

## اللي هتتعلمه
- Node و npm، وإزاي تبدأ مشروع بـ `npm create vite@latest`.
- شكل المشروع: `index.html` و `main.jsx` و `App.jsx`.
- الـ component: function بترجّع JSX.
- JSX: `className` بدل `class`، و `htmlFor` بدل `for`، والـ curly braces.
- الـ props: تبعت معلومة للـ component من بره.
- `map` و `key`: تعرض قايمة من array.
- `import` و `export` بين الملفات.

## تشغّلها إزاي
محتاج [Node.js](https://nodejs.org) على جهازك. افتح الفولدر في الترمينال واكتب:

```
npm install
npm run dev
```

وافتح اللينك اللي هيظهر (غالباً `http://localhost:5173`).

## التحدي
اعمل component اسمه `SkillItem` بياخد `name` ويرجّع `li`، واستخدمه جوه الـ `map`.
حط الكود بتاعك في كومنتات الفيديو.
