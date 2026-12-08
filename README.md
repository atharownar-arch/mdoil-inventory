# جرد مواد الدعاية — MD Oil
موقع من **أثر للخدمات الإعلانية** لجرد مواد الدعاية. العميل يعدّل التوفر والكمية من الموقع، وكل تعديل يُكتب مباشرة في جدول Google Sheets.

## 1) تجهيز جدول Google (مرة واحدة)
1. أنشئ جدول جديد في Google Sheets (sheets.new).
2. من القائمة: **Extensions ▸ Apps Script** (الإضافات ▸ برمجة التطبيقات).
3. احذف الموجود والصق محتوى الملف `google-apps-script/Code.gs` كاملاً، ثم احفظ.
4. اختر الدالة `setup` من الأعلى واضغط **Run**، ووافق على الصلاحيات المطلوبة. ستظهر ورقة «جرد مواد الدعاية» فيها كل العناصر.
5. اضغط **Deploy ▸ New deployment** ← النوع **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
6. اضغط Deploy وانسخ رابط **Web app URL** (ينتهي بـ `/exec`).

## 2) ربط الموقع
افتح `index.html` وابحث عن السطر:
```js
const API_URL = "";
```
وضع الرابط بين علامتي التنصيص.

## 3) النشر على GitHub Pages
1. ارفع كل ملفات هذا المجلد إلى مستودع عام (Public).
2. من المستودع: **Settings ▸ Pages ▸ Build and deployment**: Source = **Deploy from a branch**، Branch = **main** / **(root)** ← Save.
3. بعد دقيقة يظهر رابط الموقع بالشكل: `https://USERNAME.github.io/REPO/` — أرسله للعميل.

## ملاحظات
- التعديلات تظهر في جدول Google فوراً، وفي الموقع المفتوح عندك خلال ~8 ثوانٍ.
- أي شخص لديه رابط الموقع يستطيع التعديل، فأرسله للعميل فقط.
- إذا عدّلت كود Apps Script لاحقاً: Deploy ▸ Manage deployments ▸ Edit ▸ Version: New version (حتى يبقى نفس الرابط).
