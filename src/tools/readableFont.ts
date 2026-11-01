import { injectToolCSS } from "../utils/cssGenerator";
import IToolConfig from "../types/IToolConfig";
import { ALL_ELEMENT_SELECTORS, TEXT_SELECTORS } from "../enum/Selectors";
import { resolveFromScript } from "../utils/scriptUrl";

// The dyslexia font loads from a "fonts/" folder next to the widget script,
// so the widget never calls a third-party host. If the script URL is unknown
// (ES module or inline script), no font file loads and the fallback fonts apply.
const fontWoff2 = resolveFromScript("fonts/OpenDyslexic-Regular.woff2");
const fontWoff = resolveFromScript("fonts/OpenDyslexic-Regular.woff");
const fontFace = fontWoff2 && fontWoff
    ? `@font-face {font-family: OpenDyslexic3;src: url("${fontWoff2}") format("woff2"), url("${fontWoff}") format("woff");}`
    : "";

export const readableFontConfig: IToolConfig = {
    id: "readable-font",
    selector: `html`,
    childrenSelector: [...ALL_ELEMENT_SELECTORS, ...TEXT_SELECTORS],
    styles: {
        'font-family': 'OpenDyslexic3,Comic Sans MS,Arial,Helvetica,sans-serif'
    },
    css: fontFace
}

export default function readableFont(enable=false) {
    injectToolCSS({
        ...readableFontConfig,
        enable
    })
}