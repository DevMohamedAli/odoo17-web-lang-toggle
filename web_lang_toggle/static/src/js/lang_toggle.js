/** @odoo-module **/

/**
 * Backend language toggle (systray).
 *
 * Odoo 17 has no language switcher in the backend user menu; users have to open
 * Preferences.  This systray item lists the active languages and writes
 * ``res.users.lang`` for the current user, then reloads the page.
 *
 * ``lang`` is in ``res.users.SELF_WRITEABLE_FIELDS``, so a regular user may change
 * their own language.  Writing it clears the registry caches, and on the next
 * request the web client is served in the new language.
 */

import { Dropdown } from "@web/core/dropdown/dropdown";
import { DropdownItem } from "@web/core/dropdown/dropdown_item";
import { browser } from "@web/core/browser/browser";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

import { Component, onWillStart, useState } from "@odoo/owl";

export class WebLangToggle extends Component {
    static template = "web_lang_toggle.LangToggle";
    static components = { Dropdown, DropdownItem };
    static props = {};

    setup() {
        this.user = useService("user");
        this.orm = useService("orm");
        this.state = useState({
            current: this.user.lang,
            langs: [],
            switching: false,
        });
        // res.lang is readable by base.group_user.
        onWillStart(async () => {
            this.state.langs = await this.orm.searchRead(
                "res.lang",
                [["active", "=", true]],
                ["code", "name"],
                { order: "name" }
            );
        });
    }

    get currentCode() {
        const code = this.state.current || "en_US";
        return code.split("_")[0].toUpperCase();
    }

    get currentName() {
        const lang = this.state.langs.find((l) => l.code === this.state.current);
        return lang ? lang.name : this.state.current;
    }

    async selectLang(code) {
        if (code === this.state.current || this.state.switching) {
            return;
        }
        this.state.switching = true;
        try {
            await this.orm.write("res.users", [this.user.userId], { lang: code });
            browser.location.reload();
        } catch (error) {
            this.state.switching = false;
            throw error;
        }
    }
}

export const systrayItem = {
    Component: WebLangToggle,
    isDisplayed(env) {
        // Only useful when more than one language is installed.
        return (env.services.user.lang || "").length > 0;
    },
};

registry.category("systray").add("web_lang_toggle.LangToggle", systrayItem, {
    sequence: 90,
});
