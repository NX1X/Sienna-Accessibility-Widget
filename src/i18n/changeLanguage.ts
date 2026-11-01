import {
    saveUserSettings,
    userSettings
} from "@/globals/userSettings";
import { LANGUAGES } from "./Languages";
import translateWidget from "@/views/menu/translateWidget";
import { $menu } from "@/views/menu/menu";

export function changeLanguage(newLang?: string | null) {
    newLang = String(newLang || "").toLowerCase();

    if (!LANGUAGES.some(lang => lang.code === newLang)) {
        newLang = "en";
    }

    if (userSettings.lang !== newLang) {
        userSettings.lang = newLang;

        // The menu exists only after the first open. Before that, a language
        // change (html lang observer or window.SiennaPlugin) still applies.
        const $lang = $menu?.querySelector<HTMLSelectElement>("#asw-language");
        if ($lang) {
            $lang.value = newLang;
        }

        translateWidget();
        saveUserSettings();
    }
}