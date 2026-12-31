import {
    saveUserSettings,
    userSettings
} from "@/globals/userSettings";
import { findLanguage } from "./Languages";
import translateWidget from "@/views/menu/translateWidget";
import { $menu } from "@/views/menu/menu";

export function changeLanguage(newLang?: string | null) {
    newLang = findLanguage(newLang);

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