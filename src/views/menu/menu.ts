// @ts-ignore
import template from "./menu.html";

import FilterButtons from "./FilterButtons";
import ContentButtons from "./ContentButtons";
import VisualButtons from "../../enum/VISUAL_PRESETS";
import ExtraButtons from "../../enum/EXTRA_PRESETS";

import renderButtons from "./renderButtons";
import toggle from "../../utils/toggle";
import adjustFontSize from "../../tools/adjustFontSize";
import renderTools from "./renderTools";
import { getSettings, getState, saveSettings, saveState } from "../../storage";
import reset from "./reset";
import renderFilter from "./renderFilter";
import translateMenu from "./translateMenu";

import { ILanguage, LANGUAGES } from "../../enum/Languages";
import { PROFILES } from "../../enum/PROFILE_PRESETS";
import { t } from "../../i18n";
import pageStructure from "../../tools/pageStructure";

function renderProfiles() {
    return PROFILES.map(profile => {
        const settings = getSettings();
        const isActive = settings?.states?.activeProfile === profile.key;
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

export interface IRenderMenuArgs {
    container: HTMLElement,
    position?: string,
    lang?: string
}

export function renderMenu({
    container,
    position,
    ...options
}: IRenderMenuArgs) {
    const $container: HTMLElement = document.createElement("div");
    $container.innerHTML = template;

    const $menu: HTMLElement = $container.querySelector(".asw-menu");

    if (position?.includes("right")) {
        $menu.style.right = '0px';
        $menu.style.left = 'auto';
    }

    $menu.querySelector(".content").innerHTML = renderButtons(ContentButtons);
    $menu.querySelector(".visual-navigation").innerHTML = renderButtons(VisualButtons, 'asw-visual');
    $menu.querySelector(".tools").innerHTML = renderButtons(ExtraButtons, 'asw-tools');
    $menu.querySelector(".contrast").innerHTML = renderButtons(FilterButtons, 'asw-filter');
    $menu.querySelector(".profiles").innerHTML = renderProfiles();

    $container.querySelectorAll('.asw-menu-close, .asw-overlay').forEach((el: HTMLElement) => {
        el.addEventListener('click', () => {
            toggle($container, false)
        });
    })

    $menu.querySelectorAll(".asw-adjust-font div[role='button']").forEach((el: HTMLElement) => {
        el.addEventListener("click", () => {
            const margin = 0.1;

            let fontSize = getState("fontSize") ?? 1;
            if (el.classList.contains('asw-minus')) {
                fontSize -= margin;
            } else {
                fontSize += margin;
            }

            fontSize = Math.max(fontSize, 0.1);
            fontSize = Math.min(fontSize, 2);
            fontSize = Number(fontSize.toFixed(2));

            adjustFontSize(fontSize || 1);

            saveState({ fontSize });
        });
    });

    $menu.querySelectorAll(".asw-profile-btn").forEach((el: HTMLElement) => {
        el.addEventListener("click", () => {
            let key = el.dataset.key;
            let profile = PROFILES.find(p => p.key === key);
            let isSelected = !el.classList.contains("asw-selected");

            // Deselect all profiles
            $menu.querySelectorAll(".asw-profile-btn").forEach((pEl: HTMLElement) => {
                pEl.classList.remove("asw-selected");
            });

            if (isSelected) {
                el.classList.add("asw-selected");

                // Apply profile settings
                saveState(profile.settings);

                // Track active profile
                saveState({ activeProfile: key });
            } else {
                // Revert all settings the profile had applied
                const revertSettings: { [key: string]: any } = {};
                for (const settingKey in profile.settings) {
                    revertSettings[settingKey] = settingKey === 'contrast' ? false : false;
                }
                saveState({ ...revertSettings, activeProfile: false });
            }

            // Sync UI for all buttons
            let updatedSettings = getSettings();
            $menu.querySelectorAll(".asw-btn").forEach((btn: HTMLElement) => {
                let btnKey = btn.dataset.key;
                let active = updatedSettings.states[btnKey];

                if (btn.classList.contains('asw-filter')) {
                    btn.classList.toggle('asw-selected', updatedSettings.states.contrast === btnKey);
                } else {
                    btn.classList.toggle('asw-selected', !!active);
                }
            });

            renderTools();
            renderFilter();
        });
    });

    $menu.querySelectorAll(".asw-btn").forEach((el: HTMLElement) => {
        el.addEventListener("click", () => {
            const key = el.dataset.key;
            const isSelected = !el.classList.contains("asw-selected");

            if (el.classList.contains('asw-filter')) {
                $menu.querySelectorAll('.asw-filter').forEach((el: HTMLElement) => {
                    el.classList.remove('asw-selected');
                });

                saveState({
                    contrast: isSelected ? key : false
                });

                if (isSelected) {
                    el.classList.add('asw-selected');
                }

                renderFilter();
            } else if (key === "page-structure") {
                el.classList.toggle('asw-selected', isSelected);

                pageStructure(true);
            } else {
                el.classList.toggle('asw-selected', isSelected);

                saveState({
                    [key]: isSelected
                });

                renderTools();
            }
        });
    });

    $menu.querySelector('.asw-menu-reset')?.addEventListener('click', () => {
        reset();
    });


    let settings = getSettings();

    let fontSize = Number(settings?.states?.fontSize) || 1;

    if (fontSize != 1) {
        $menu.querySelector(".asw-amount").innerHTML = `${fontSize * 100}%`;
    }

    let $lang: HTMLSelectElement = $menu.querySelector("#asw-language");
    $lang.innerHTML = LANGUAGES.map((lang: ILanguage) => `<option value="${lang.code}">${lang.label}</option>`).join('');

    if (settings.lang !== options.lang) {
        saveSettings({
            lang: options.lang
        });
    }

    $lang.value = options?.lang || "en";

    $lang?.addEventListener("change", () => {
        saveSettings({
            lang: $lang.value
        });

        translateMenu(container);
    });

    translateMenu($menu);

    if (settings.states) {
        for (let key in settings.states) {
            if (settings.states[key] && key !== "fontSize") {
                let selector = key === "contrast" ? settings.states[key] : key;
                $menu.querySelector(`.asw-btn[data-key="${selector}"]`)?.classList?.add("asw-selected")
            }
        }
        if (settings.states.activeProfile) {
            $menu.querySelector(`.asw-profile-btn[data-key="${settings.states.activeProfile}"]`)?.classList?.add("asw-selected");
        }
    }

    container.appendChild($container);

    return $container;
}