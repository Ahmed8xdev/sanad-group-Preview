# منصة سند جروب — نموذج تفاعلي (Prototype)

تطبيق ويب تفاعلي مطابق لتصميم Figma الخاص بمنصة سند جروب (٢٤ شاشة)، مبني بـ Next.js 16 + React 19 + Tailwind CSS 4، باللغة العربية (RTL).

## التشغيل محلياً

```bash
npm install
npm run build
npm start
```

ثم افتح http://localhost:3000

للتطوير: `npm run dev`

## النشر على Vercel

المشروع جاهز للنشر المباشر: ادفع الريبو على GitHub ثم Import في Vercel (Framework: Next.js — الإعدادات الافتراضية كافية).

## الصفحات

- `/` الرئيسية — `/courses` التعليم — `/courses/catalog` الكورسات — `/courses/details` تفاصيل كورس
- `/store` المتجر — `/store/product` منتج — `/store/cart` السلة — `/store/checkout` إتمام الطلب (مع نافذة نجاح الدفع) — `/success` نجاح العملية
- `/login` تسجيل الدخول — `/contact` اتصل بنا — `/youm-alkheir` يوم الخير — `/medical-card` الكارت الطبي
- لوحة المدير: `/admin` + `/admin/users` `/admin/providers` `/admin/products` `/admin/events` `/admin/reports`
- لوحة المؤسسة: `/org` + `/org/events` `/org/store` `/org/courses` `/org/reports`
- حساب المستخدم: `/account`

## ملاحظات نطاق النموذج

- كل التفاعلات Client-side (تسجيل الدخول، السلة، الدفع، الفلاتر، التبويبات) — لا يوجد Backend أو قاعدة بيانات أو بوابة دفع حقيقية؛ كل البيانات تجريبية مطابقة للتصميم.
- صفحتا `/admin` و `/org` الرئيسيتان مجمّعتان من مكونات التصميم لأن الروابط موجودة في القوائم الجانبية بدون فريم مستقل.
- الأصول: 81 صورة أصلية مستخرجة من ملف Figma في `public/assets/`.

## فجوة معروفة

اللوجو والأيقونات بصيغة Vector الأصلية (SVG) لم تصل بعد — الموجود حالياً إعادة رسم مؤقتة في `public/logo.svg` بانتظار الملف الأصلي لاستبدالها 1:1.
