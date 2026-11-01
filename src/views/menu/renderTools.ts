
import { 
    userSettings
} from '@/globals/userSettings';

import stopAnimations from "@/tools/stopAnimations";
import readableFont from "@/tools/readableFont";
import bigCursor from "@/tools/bigCursor";
import highlightTitle from "@/tools/highlightTitle";
import readingGuide from "@/tools/readingGuide";
import highlightLinks from "@/tools/highlightLinks";
import adjustLetterSpacing from "@/tools/adjustLetterSpacing";
import adjustLineHeight from "@/tools/adjustLineHeight";
import adjustFontWeight from "@/tools/adjustFontWeight";

import screenReader from "../../tools/screenReader";
import hideImages from "../../tools/hideImages";
import imageTooltips from "../../tools/imageTooltips";
import superFocus from "../../tools/superFocus";
import magnifier from "../../tools/magnifier";

export default function renderTools() {
    const states = userSettings?.states ?? {};
    const isOn = (key: string): boolean => Boolean(states[key]);

    highlightTitle(isOn('highlight-title'));
    highlightLinks(isOn('highlight-links'));

    adjustLetterSpacing(isOn('letter-spacing'));
    adjustLineHeight(isOn('line-height'));
    adjustFontWeight(isOn('font-weight'));

    readableFont(isOn('readable-font'));

    readingGuide(isOn('readable-guide'));
    stopAnimations(isOn('stop-animations'));
    bigCursor(isOn('big-cursor'));
    screenReader(isOn('screen-reader'));
    hideImages(isOn('hide-images'));
    imageTooltips(isOn('image-tooltips'));
    superFocus(isOn('super-focus'));
    magnifier(isOn('magnifier'));
}