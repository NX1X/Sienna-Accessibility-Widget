import template from "./menu.html";

import FilterButtons from "./FilterButtons";
import ContentButtons from "./ContentButtons";

import renderButtons from "./renderButtons";
import adjustFontSize from "../../tools/adjustFontSize";
import renderTools from "./renderTools";
import reset from "./reset";

import { ILanguage, LANGUAGES } from "../../i18n/Languages";

import css from "./menu.css";
import { pluginConfig } from "@/globals/pluginConfig";
import { userSettings, saveUserSettings, setUserProfile } from "@/globals/userSettings";
import { changeLanguage } from "@/i18n/changeLanguage";
import toggleMenu from "./toggleMenu";
import { $widget } from "../widget/widget";
import query from "@/utils/query";
import { PROFILES } from "../../enum/PROFILE_PRESETS";
import { t } from "../../i18n/translate";
import pageStructure from "@/tools/pageStructure";
import renderFilter from "./renderFilter";
import VISUAL_PRESETS from "@/enum/VISUAL_PRESETS";
import EXTRA_PRESETS from "@/enum/EXTRA_PRESETS";
import runAccessibility from "./runAccessibility";
import toggleScreenReader from "./toggleScreenReader";

function renderProfiles() {
    return PROFILES.map(profile => {
        const settings = userSettings;
        const isActive = settings.activeProfile === profile.key;
        return `
            <button class="asw-profile-btn ${isActive ? 'asw-selected' : ''}" 
                 data-key="${profile.key}" 
                 type="button"
                 aria-label="${t(profile.label)}"
                 aria-pressed="${isActive}">
                <div class="asw-profile-icon">
                    ${profile.icon}
                </div>
                <div class="asw-profile-content">
                    <div class="asw-profile-title asw-translate" data-translate="${profile.label}">${t(profile.label)}</div>
                    <div class="asw-profile-desc asw-translate" data-translate="${profile.description}">${t(profile.description)}</div>
                </div>
                <div class="asw-profile-toggle"></div>
            </button>
        `;
    }).join('');
}

export default function renderMenu() {
    const $container: HTMLElement = document.createElement("div");
    $container.innerHTML = `<style>${css}</style>` + template;

    const $menu = query($container, ".asw-menu");
    if (pluginConfig?.position?.includes("right")) {
        $menu.style.right = '0px';
        $menu.style.left = 'auto';
    }

    query($menu, ".content").innerHTML = renderButtons(ContentButtons);
    query($menu, ".visual-navigation").innerHTML = renderButtons(VISUAL_PRESETS, 'asw-visual');
    query($menu, ".tools").innerHTML = renderButtons(EXTRA_PRESETS, 'asw-tools');
    query($menu, ".contrast").innerHTML = renderButtons(FilterButtons, 'asw-filter');
    query($menu, ".profiles").innerHTML = renderProfiles();

    // *** States UI Rendering ***
    const states = userSettings?.states;

    const fontSize = Number(states?.fontSize) || 1;
    if (fontSize != 1) {
        query($menu, ".asw-amount").textContent = `${(fontSize * 100).toFixed(0)}%`;
    }

    if (states) {
        const buttons = Array.from($menu.querySelectorAll<HTMLElement>('.asw-btn'));

        Object.entries(states).forEach(([key, value]) => {
            if (value && key !== "fontSize") {
                const selector = key === "contrast" ? states[key] : key;
                const btn = buttons.find(b => b.dataset.key === selector);
                if (btn) btn.classList.add("asw-selected");
            }
        });
    }

    // *** Translations ***
    if (!userSettings.lang && pluginConfig?.lang) {
        userSettings.lang = pluginConfig.lang;
    }

    if (!LANGUAGES.some(lang => lang.code === userSettings.lang)) {
        userSettings.lang = "en";
    }

    const $lang = query<HTMLSelectElement>($menu, "#asw-language");
    const langOptions = LANGUAGES.map((lang: ILanguage) => `<option value="${lang.code}">${lang.label}</option>`).join('');
    $lang.innerHTML = langOptions;
    $lang.value = userSettings.lang ?? "en";
    $lang.addEventListener("change", () => {
        changeLanguage($lang.value);
    });

    // Match on dataset.key. The stored value never becomes part of a selector.
    if (userSettings.activeProfile) {
        $menu.querySelectorAll<HTMLElement>(".asw-profile-btn").forEach((el) => {
            if (el.dataset.key === userSettings.activeProfile) {
                el.classList.add("asw-selected");
                el.setAttribute("aria-pressed", "true");
            }
        });
    }

    // *** Utils ***
    $container.querySelectorAll('.asw-menu-close, .asw-overlay').forEach((el) =>
        el.addEventListener('click', toggleMenu)
    );

    $container.querySelectorAll('.asw-menu-reset').forEach((el) =>
        el.addEventListener('click', reset)
    );

    // *** Controls ***
    $menu.querySelectorAll<HTMLElement>(".asw-plus, .asw-minus").forEach((el) => {
        el.addEventListener("click", () => {
            const difference = 0.1;

            let fontSize = userSettings?.states?.fontSize || 1;
            if (el.classList.contains('asw-minus')) {
                fontSize -= difference;
            } else {
                fontSize += difference;
            }

            fontSize = Math.max(fontSize, 0.1);
            fontSize = Math.min(fontSize, 2);
            fontSize = Number(fontSize.toFixed(2));

            query(document, ".asw-amount").textContent = `${(fontSize * 100).toFixed(0)}%`;

            adjustFontSize(fontSize);
            userSettings.states.fontSize = fontSize;

            saveUserSettings();
        });
    });

    $menu.querySelectorAll<HTMLElement>(".asw-profile-btn").forEach((el) => {
        el.addEventListener("click", () => {
            const key = el.dataset.key;
            const profile = PROFILES.find(p => p.key === key);
            if (!key || !profile) return;

            const isSelected = !el.classList.contains("asw-selected");

            // Deselect all profiles
            $menu.querySelectorAll<HTMLElement>(".asw-profile-btn").forEach((pEl) => {
                pEl.classList.remove("asw-selected");
                pEl.setAttribute("aria-pressed", "false");
            });

            if (isSelected) {
                el.classList.add("asw-selected");
                el.setAttribute("aria-pressed", "true");

                // Apply profile settings
                setUserProfile(key, { ...profile.settings });
            } else {
                // Turning a profile off clears all settings
                setUserProfile('', {});
            }

            // Sync UI for all buttons
            const states = userSettings.states;
            $menu.querySelectorAll<HTMLElement>(".asw-btn").forEach((btn) => {
                const btnKey = btn.dataset.key;
                const active = btn.classList.contains('asw-filter')
                    ? states.contrast === btnKey
                    : Boolean(btnKey && states[btnKey]);

                btn.classList.toggle('asw-selected', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            runAccessibility();

            if (profile.settings['screen-reader']) {
                toggleScreenReader(Boolean(userSettings.states['screen-reader']));
            }
        });
    });

    $menu.querySelectorAll<HTMLElement>(".asw-btn").forEach((el) => {
        el.addEventListener("click", () => {
            const key = el.dataset.key;
            const isSelected = !el.classList.contains("asw-selected");

            // --- Contrast ---
            if (el.classList.contains("asw-filter")) {
                $menu.querySelectorAll(".asw-filter").forEach((el) => {
                    el.classList.remove("asw-selected");
                    el.setAttribute("aria-pressed", "false");
                });

                if (isSelected) {
                    el.classList.add("asw-selected");
                    el.setAttribute("aria-pressed", "true");
                }

                userSettings.states.contrast = isSelected ? key : false;
                renderFilter();

                saveUserSettings();

                return;
            } else if (key === "page-structure") {
                el.classList.toggle('asw-selected', isSelected);

                pageStructure(true);
            }

            el.classList.toggle("asw-selected", isSelected);
            el.setAttribute("aria-pressed", String(isSelected));
            if (key) userSettings.states[key] = isSelected;
            renderTools();

            saveUserSettings();
        });
    });

    query($menu, ".asw-btn[data-key='screen-reader']").addEventListener("click", () => {
        toggleScreenReader(Boolean(userSettings.states['screen-reader']));
    });

    $widget.appendChild($container);

    return $container;
}