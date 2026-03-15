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
            background: #333;
            color: #fff;
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            white-space: nowrap;
            z-index: 1000000;
            pointer-events: none;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            margin-bottom: 5px;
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
