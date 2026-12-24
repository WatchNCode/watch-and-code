# 10: useState في React (الفورم يرد عليك)

نفس تطبيق [فيديو 09](../09-react-basics)، بس الفورم بقى يرد على اللي بيبعت بـ `useState`، وفيه عدّاد للرسايل.

**الشرح:** [الفيديو على يوتيوب](https://youtu.be/nwbnofJvoXs)

## اللي هتتعلمه
- ليه الـ variable العادي مابيغيّرش الصفحة في React.
- `useState`: القيمة والـ function اللي بتغيّرها.
- الـ controlled input: `value` و `onChange`.
- `onSubmit` و `event.preventDefault()`.
- تعرض حاجة بشرط في JSX: `&&` والـ question mark والـ colon.
- تحديث الـ state بناءً على قيمته القديمة.

## تشغّلها إزاي
محتاج [Node.js](https://nodejs.org) على جهازك. افتح الفولدر في الترمينال واكتب:

```
npm install
npm run dev
```

وافتح اللينك اللي هيظهر (غالباً `http://localhost:5173`).

## التحدي
تحت خانة الرسالة، اعرض عدد الحروف اللي اتكتبت وجنبه `/ 200`، والرقم يتغيّر مع كل حرف (دوّر على `length`).
حط الكود بتاعك في كومنتات الفيديو.
