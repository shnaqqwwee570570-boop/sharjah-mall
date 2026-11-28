# Sharjah Mall

مشروع متجر إلكتروني بسيط باستخدام React و TypeScript و Vite. تم تجهيز المشروع ليكون سهل التشغيل والفهم والتعديل.

## فكرة المشروع

واجهة متجر تعرض منتجات غذائية وأقسامًا مختلفة. يستطيع المستخدم:
- عرض المنتجات والأقسام.
- البحث عن منتج بالاسم أو القسم.
- تصفية المنتجات حسب القسم.
- إضافة المنتجات إلى سلة التسوق.
- زيادة أو تقليل الكمية وحذف المنتجات.
- مشاهدة المجموع وسعر التوصيل الوهمي وإتمام طلب تجريبي.

> ملاحظة: المشروع واجهة Frontend تعليمية. لا يوجد خادم أو قاعدة بيانات، وإتمام الطلب يعرض رسالة نجاح فقط.

## المتطلبات

- Node.js إصدار 18 أو أحدث.
- npm.

## تشغيل المشروع

افتح مجلد المشروع في VS Code أو Terminal، ثم نفّذ:

```bash
npm install
npm run dev
```

افتح الرابط الذي يظهر في Terminal (غالبًا `http://localhost:5173`).

لبناء نسخة الإنتاج:

```bash
npm run build
```

## أهم الملفات

```text
client/
  src/
    components/       # أجزاء الواجهة مثل Header و Cart و ProductCard
    data/products.ts  # بيانات المنتجات والأقسام
    App.tsx           # إدارة البحث والتصنيف وسلة التسوق
    index.css         # تنسيق وتصميم الموقع
    main.tsx          # نقطة تشغيل React
  index.html
vite.config.ts
package.json
```

## شرح سريع للكود

- `products.ts`: يحتوي على بيانات المنتجات، مثل الاسم والسعر والقسم والصورة.
- `App.tsx`: يستخدم React State لحفظ القسم المختار، نص البحث، ومحتويات السلة.
- `ProductList.tsx`: يعرض المنتجات التي تطابق البحث والقسم.
- `Cart.tsx`: يعرض المنتجات المضافة ويحسب المجموع.
- `Header.tsx`: يحتوي على روابط التنقل والبحث وزر السلة.

## رفع المشروع إلى GitHub

1. سجّل الدخول إلى GitHub وأنشئ Repository جديدًا باسم `sharjah-mall`.
2. لا تختَر إنشاء README أو `.gitignore` من GitHub لأنهما موجودان في المشروع.
3. فك ضغط ملف المشروع وافتح Terminal داخل المجلد الذي يحتوي على `package.json`.
4. نفّذ الأوامر التالية:

```bash
git init
git add .
git commit -m "Add Sharjah Mall React project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sharjah-mall.git
git push -u origin main
```

استبدل `YOUR-USERNAME` باسم حسابك في GitHub.

## إضافة الدكتورة كمساهمة (Collaborator)

بعد رفع المشروع:
1. افتح صفحة المستودع على GitHub.
2. اختر **Settings** ثم **Collaborators** أو **Collaborators and teams**.
3. اضغط **Add people**.
4. اكتب البريد الظاهر في صورة تعليمات السبورة: `maryam772001@gmail.com`.
5. تأكد من البريد مع الدكتورة قبل الإرسال، ثم أرسل الدعوة.

لا تشارك كلمة مرور حساب GitHub مع أي شخص. يكفي إرسال دعوة Collaborator من إعدادات المستودع.
