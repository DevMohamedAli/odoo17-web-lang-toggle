# Backend Language Toggle

Switch your own interface language from the backend systray in one click.

Odoo 17.0 Community · technical name `web_lang_toggle` · license LGPL-3

## What it does

Odoo 17 has no language switcher in the backend: a user has to open *My Preferences*, change
*Language* and save. This module adds a globe icon with the current language code (for example `EN`, `AR`)
to the systray. Clicking it lists the active languages; choosing one writes the language on the current
user and reloads the page.

This is a small module: one OWL component, one template and a few lines of SCSS. There is no Python
business logic.

## Features

- Systray dropdown with every active language (`res.lang`), sorted by name, the current one checked.
- Changes only the language of the logged-in user (`res.users.lang`), which any internal user may write on their own record.
- Reloads the web client so menus, views and data are shown in the new language.
- No configuration, no new models, no access rights.

## Screenshots

![Systray with the language code](web_lang_toggle/static/description/screenshot_1.png)
![Language dropdown](web_lang_toggle/static/description/screenshot_2.png)

## Installation

1. Copy the `web_lang_toggle` folder into your addons path.
2. Update the apps list and install **Backend Language Toggle**.

## Configuration

Nothing to configure. Activate the languages you want under *Settings > General Settings >
Languages*; the dropdown lists every active language.

## Usage

Click the globe icon in the top bar and pick a language. The page reloads in that language.

## Dependencies

`web` (Odoo Community).

## Known limitations

- The icon is shown even when only one language is active (the list then has one entry).
- Changing the language reloads the page: unsaved changes in an open form are lost, as with any reload.
- The website (frontend) is not affected; it has its own language selector.

## License

LGPL-3. See the `LICENSE` file or <https://www.gnu.org/licenses/lgpl-3.0.html>.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Author

Mohamed Ali Abohsan - <https://github.com/DevMohamedAli>

---

<div dir="rtl">

# تبديل لغة الواجهة الخلفية

## ماذا تفعل

لا يوجد في Odoo 17 زر لتغيير اللغة داخل الواجهة الخلفية: على المستخدم أن يفتح *تفضيلاتي* ويغير
*اللغة* ثم يحفظ. تضيف هذه الوحدة أيقونة كرة أرضية في الشريط العلوي مع رمز اللغة الحالية (مثل `EN` أو `AR`).
عند الضغط عليها تظهر اللغات المفعّلة، واختيار لغة يحفظها للمستخدم الحالي ويعيد تحميل الصفحة.

الوحدة صغيرة: مكوّن OWL واحد وقالب واحد وبضعة أسطر SCSS، ولا يوجد فيها منطق Python.

## المزايا

- قائمة منسدلة في الشريط العلوي فيها كل اللغات المفعّلة مرتبة بالاسم، والحالية عليها علامة.
- تغيّر لغة المستخدم الحالي فقط (`res.users.lang`)، وهو حقل يسمح Odoo لكل مستخدم داخلي بتعديله لنفسه.
- تعيد تحميل الواجهة لتظهر القوائم والشاشات باللغة الجديدة.
- لا إعدادات ولا نماذج جديدة ولا صلاحيات.

## صور الشاشة

![رمز اللغة في الشريط العلوي](web_lang_toggle/static/description/screenshot_1.png)
![قائمة اللغات](web_lang_toggle/static/description/screenshot_2.png)

## التثبيت

1. انسخ مجلد `web_lang_toggle` إلى مسار الإضافات.
2. حدّث قائمة التطبيقات وثبّت **Backend Language Toggle**.

## الإعداد

لا يوجد ما يُضبط. فعّل اللغات المطلوبة من *الإعدادات > الإعدادات العامة > اللغات*، والقائمة تعرض كل لغة مفعّلة.

## الاستخدام

اضغط أيقونة الكرة الأرضية في الشريط العلوي واختر لغة، فتُعاد الصفحة بتلك اللغة.

## المتطلبات

`web` (من Odoo Community).

## حدود معروفة

- تظهر الأيقونة حتى لو كانت هناك لغة واحدة مفعّلة فقط.
- تغيير اللغة يعيد تحميل الصفحة، فتضيع التعديلات غير المحفوظة في نموذج مفتوح.
- لا تؤثر على الموقع الإلكتروني، فله أداة اختيار لغة خاصة به.

## الترخيص

LGPL-3.

## المساهمة

نرحب بالبلاغات وطلبات الدمج. اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) أولاً.

## المؤلف

محمد علي أبوحصان - <https://github.com/DevMohamedAli>

</div>

---

<sub>Icon based on [Lucide](https://lucide.dev) (ISC licence). Odoo is a trademark of Odoo S.A.; this module is not affiliated with Odoo S.A.</sub>
