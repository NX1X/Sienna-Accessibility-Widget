import { setUserProfile, userSettings } from "@/globals/userSettings";
import runAccessibility from "./runAccessibility";
import toggleScreenReader from "./toggleScreenReader";

export default function reset() {
    const screenReaderEnabled = userSettings?.states?.['screen-reader']

    document?.querySelectorAll(".asw-selected")?.forEach(el => el?.classList?.remove("asw-selected"));
    document?.querySelectorAll(".asw-menu [aria-pressed]")?.forEach(el => el.setAttribute("aria-pressed", "false"));
    setUserProfile('', {});
    runAccessibility();

    if(screenReaderEnabled) {
        toggleScreenReader(false);
    }
}