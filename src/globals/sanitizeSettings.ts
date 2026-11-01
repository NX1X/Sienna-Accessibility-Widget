import { ISettingsStates, IUserSettings } from "@/types/ISettings";
import { LANGUAGES } from "@/i18n/Languages";
import { PROFILES } from "@/enum/PROFILE_PRESETS";
import FILTERS from "@/enum/Filters";
import TOOL_PRESETS from "@/enum/TOOL_PRESETS";
import VISUAL_PRESETS from "@/enum/VISUAL_PRESETS";
import EXTRA_PRESETS from "@/enum/EXTRA_PRESETS";
import ContentButtons from "@/views/menu/ContentButtons";

// The on/off tools. Their state is a boolean.
const TOOL_KEYS = new Set<string>(
    [...TOOL_PRESETS, ...VISUAL_PRESETS, ...EXTRA_PRESETS, ...ContentButtons].map(tool => tool.key)
);

const hasOwn = (obj: object, key: string) => Object.prototype.hasOwnProperty.call(obj, key);

const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

function sanitizeFontSize(value: unknown): number {
    const size = Number(value);
    if (!Number.isFinite(size) || size <= 0) {
        return 1;
    }
    return Number(Math.min(Math.max(size, 0.1), 2).toFixed(2));
}

function sanitizeStates(value: unknown): ISettingsStates {
    const states: ISettingsStates = {};
    if (!isObject(value)) {
        return states;
    }

    for (const key of Object.keys(value)) {
        const state = value[key];
        if (key === "fontSize") {
            states.fontSize = sanitizeFontSize(state);
        } else if (key === "contrast") {
            if (typeof state === "string" && hasOwn(FILTERS, state)) {
                states.contrast = state;
            }
        } else if (TOOL_KEYS.has(key) && (typeof state === "boolean" || typeof state === "number")) {
            // Some profiles store 1 for "on" (see PROFILE_PRESETS.ts).
            states[key] = Boolean(state);
        }
    }
    return states;
}

// Stored settings come from localStorage or a cookie, so they are untrusted.
// Keep only known keys with valid values and drop everything else.
export function sanitizeSettings(value: unknown): Partial<IUserSettings> {
    const settings: Partial<IUserSettings> = {};
    if (!isObject(value)) {
        return settings;
    }

    const { lang, activeProfile, states } = value;
    if (typeof lang === "string" && LANGUAGES.some(language => language.code === lang)) {
        settings.lang = lang;
    }
    if (typeof activeProfile === "string" && PROFILES.some(profile => profile.key === activeProfile)) {
        settings.activeProfile = activeProfile;
    }
    if (states !== undefined) {
        settings.states = sanitizeStates(states);
    }
    return settings;
}
