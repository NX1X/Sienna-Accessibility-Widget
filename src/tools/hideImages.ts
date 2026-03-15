import { injectToolCSS } from "../utils/cssGenerator";

export const hideImagesConfig = {
    id: 'hide-images',
    enable: false,
    css: `
        img, svg, picture, video, [style*="background-image"] {
            visibility: hidden !important;
            opacity: 0 !important;
        }
        .asw-menu img, .asw-menu svg, .asw-menu-btn svg {
            visibility: visible !important;
            opacity: 1 !important;
        }
    `
};

export default function hideImages(enable = false) {
    injectToolCSS({
        ...hideImagesConfig,
        enable
    });
}
