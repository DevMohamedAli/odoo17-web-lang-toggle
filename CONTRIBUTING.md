# Contributing / المساهمة

Thank you for helping improve **Language Toggle**. Contributions of any size are welcome: bug reports, fixes, translations, docs.

## Reporting a bug
Open an [issue](https://github.com/DevMohamedAli/odoo17-web-lang-toggle/issues) with: Odoo version (17.0, Community or Enterprise), steps to reproduce, what you expected,
what happened, and the server log lines if there is a traceback. **Never paste real customer data, passwords or API keys.**

## Ideas and questions
Use [Discussions](https://github.com/DevMohamedAli/odoo17-web-lang-toggle/discussions).

## Pull requests
1. Fork the repo and create a branch from `main` (`fix/...` or `feat/...`).
2. Keep the change focused; follow the existing code style (Odoo 17 guidelines, `black`-compatible Python, LF line endings).
3. Add or update tests in `tests/`. Run them on a fresh database:
   `odoo -d test_db -i web_lang_toggle --test-enable --test-tags /web_lang_toggle --stop-after-init`
4. If you add user-visible text, update `i18n/ar.po` (Arabic) when you can.
5. Bump the version in `__manifest__.py` (`17.0.x.y.z`) when behaviour changes.
6. Open the pull request and describe what and why. By contributing you agree your work is licensed under LGPL-3.

---

<div dir="rtl">

شكراً لمساهمتك في تطوير **Language Toggle**. نرحب بأي مساهمة: الإبلاغ عن مشكلة، إصلاح، ترجمة أو توثيق.

- **مشكلة؟** افتح [Issue](https://github.com/DevMohamedAli/odoo17-web-lang-toggle/issues) واذكر نسخة أودو، خطوات إعادة المشكلة، المتوقع وما حدث. لا تضع بيانات عملاء حقيقية أو كلمات مرور.
- **فكرة أو سؤال؟** استعمل [Discussions](https://github.com/DevMohamedAli/odoo17-web-lang-toggle/discussions).
- **Pull request:** اعمل fork وفرع جديد، غيّر شيء واحد واضح، أضف اختبارات وشغّلها، حدّث الترجمة العربية إن أمكن، واشرح التغيير وسببه. مساهمتك تُنشر تحت رخصة LGPL-3.

</div>
