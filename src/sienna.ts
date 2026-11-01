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
    
    runAccessibility();
    renderWidget();

    return {
        changeLanguage
    }
}