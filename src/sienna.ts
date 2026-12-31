import runAccessibility from "@/views/menu/runAccessibility";
import { renderWidget } from "@/views/widget/widget"

import { 
    userSettings,
    getSavedUserSettings
} from '@/globals/userSettings';
import { sanitizeSettings } from '@/globals/sanitizeSettings';

import {
    pluginConfig
} from "./globals/pluginConfig";
import { changeLanguage } from "./i18n/changeLanguage";
import { findLanguage } from "./i18n/Languages";

export interface ISiennaOptions {
    lang?: string;
    position?: string | null;
    offset?: number[];
    size?: string | null;
}

export default function sienna({
    options
}: { options: ISiennaOptions }) {
    const savedSettings = sanitizeSettings(getSavedUserSettings());

    Object.assign(pluginConfig, options);
    Object.assign(userSettings, savedSettings);

    // First visit: the menu button needs the language before the menu opens.
    userSettings.lang ??= findLanguage(options.lang);
    
    runAccessibility();
    renderWidget();

    return {
        changeLanguage
    }
}