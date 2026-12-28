{
    "name": "Backend Language Toggle",
    "version": "17.0.1.0.0",
    "summary": "Switch your own interface language from the backend systray in one click",
    "author": "Mohamed Ali Abohsan",
    "website": "https://github.com/DevMohamedAli/odoo17-web-lang-toggle",
    "license": "LGPL-3",
    "category": "Extra Tools",
    "depends": ["web"],
    "data": [],
    "assets": {
        "web.assets_backend": [
            "web_lang_toggle/static/src/js/lang_toggle.js",
            "web_lang_toggle/static/src/xml/lang_toggle.xml",
            "web_lang_toggle/static/src/scss/lang_toggle.scss",
        ],
    },
    "images": ["static/description/banner.png"],
    "installable": True,
    "auto_install": False,
    "application": False,
}
