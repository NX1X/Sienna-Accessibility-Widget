import { t } from "../../i18n/translate";
import { $widget } from "@/views/widget/widget";
import { applyLanguage } from "@/i18n/direction";
import { userSettings } from "@/globals/userSettings";

function getTranslatedLabel(el: Element, defaultValue: string): string {
    const key = el.getAttribute("data-translate") || defaultValue;

    if (!el.hasAttribute("data-translate") && defaultValue) {
        el.setAttribute("data-translate", key);
    }

    return t(key);
}

export default function translateWidget(): void {
    applyLanguage($widget, userSettings.lang);

    $widget.querySelectorAll(".asw-card-title, .asw-translate").forEach((el) => {
        const text = el.textContent?.trim() || "";
        el.textContent = getTranslatedLabel(el, text);
    });

    $widget.querySelectorAll<HTMLElement>("[title]").forEach((el) => {
        const title = el.getAttribute("title") || "";
        const label = getTranslatedLabel(el, title);
        el.setAttribute("title", label);

        // Screen readers read aria-label, not title.
        if (el.hasAttribute("aria-label")) {
            el.setAttribute("aria-label", label);
        }
    });

    // Elements with a label but no title, such as the profile buttons. The
    // label has its own key, because data-translate can hold the key of a text.
    $widget.querySelectorAll<HTMLElement>("[aria-label]:not([title])").forEach((el) => {
        el.dataset.translateLabel ??= el.getAttribute("aria-label") || "";
        el.setAttribute("aria-label", t(el.dataset.translateLabel));
    });
}
