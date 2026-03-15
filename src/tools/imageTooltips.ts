import { injectToolCSS } from "../utils/cssGenerator";

export const imageTooltipsConfig = {
    id: 'image-tooltips',
    enable: false,
    css: `
        [data-asw-tooltip] {
            position: relative !important;
        }
        [data-asw-tooltip]:hover::after {
            content: attr(data-asw-tooltip);
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 4, 34, 0.85);
            backdrop-filter: blur(8px);
            color: #fff;
            padding: 10px 18px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 500;
            font-family: 'Outfit', sans-serif;
            white-space: nowrap;
            z-index: 1000000;
            pointer-events: none;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            margin-bottom: 12px;
            border: 1px solid rgba(255,255,255,0.1);
        }
    `
};

export default function imageTooltips(enable = false) {
    const images = document.querySelectorAll('img, svg, [role="img"]');

    if (enable) {
        images.forEach(img => {
            const tooltip = img.getAttribute('alt') || img.getAttribute('aria-label') || img.querySelector('title')?.textContent || img.getAttribute('title');
            if (tooltip) {
                img.setAttribute('data-asw-tooltip', tooltip);
            }
        });
        injectToolCSS({
            ...imageTooltipsConfig,
            enable
        });
    } else {
        images.forEach(img => {
            img.removeAttribute('data-asw-tooltip');
        });
        injectToolCSS({
            ...imageTooltipsConfig,
            enable
        });
    }
}
