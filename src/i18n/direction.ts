// Languages that are written from right to left. Kurdish (ku) is not here:
// its locale uses the Latin script.
const RTL_LANGUAGES = new Set(["ar", "fa", "he", "ur"]);

export function getDirection(lang?: string): "rtl" | "ltr" {
    return RTL_LANGUAGES.has(lang ?? "en") ? "rtl" : "ltr";
}

// Sets the language and the direction of an element of the widget. The page
// can have another language or direction, so the widget does not inherit them.
export function applyLanguage(el: HTMLElement, lang = "en") {
    el.lang = lang;
    el.dir = getDirection(lang);
}
