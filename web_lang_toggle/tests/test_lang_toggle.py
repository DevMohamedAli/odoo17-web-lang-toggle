from odoo.tests import TransactionCase, new_test_user, tagged


@tagged("post_install", "-at_install")
class TestLangToggle(TransactionCase):

    def test_assets_in_backend_bundle(self):
        paths = [p[0] for p in self.env["ir.asset"]._get_asset_paths("web.assets_backend", {})]
        for name in ("lang_toggle.js", "lang_toggle.xml", "lang_toggle.scss"):
            self.assertTrue(
                any(p.endswith("/web_lang_toggle/static/src/%s/%s" % (name.split(".")[1], name)) for p in paths),
                "%s is not in web.assets_backend" % name,
            )

    def test_internal_user_can_switch_own_language(self):
        # What the systray item does: the user writes res.users.lang on their own record.
        self.env["res.lang"]._activate_lang("fr_FR")
        user = new_test_user(self.env, login="lang_toggle_user", groups="base.group_user", lang="en_US")
        user.with_user(user).write({"lang": "fr_FR"})
        self.assertEqual(user.lang, "fr_FR")
        self.assertEqual(user.with_user(user).context_get()["lang"], "fr_FR")
