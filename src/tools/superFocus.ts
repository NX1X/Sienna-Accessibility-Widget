import { injectToolCSS } from "../utils/cssGenerator";

export const superFocusConfig = {
    id: 'super-focus',
    enable: false,
    css: `
        .asw-super-focus-highlight {
            position: fixed;
            pointer-events: none;
            z-index: 10000000;
            border: 4px solid #FF9800;
            border-radius: 4px;
            box-shadow: 0 0 0 4px rgba(255, 152, 0, 0.4);
            transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            opacity: 0;
            display: none;
            animation: asw-pulse-focus 1.5s infinite;
        }

        .asw-super-focus-highlight.active {
            opacity: 1;
            display: block;
        }

        @keyframes asw-pulse-focus {
            0% { box-shadow: 0 0 0 0px rgba(255, 152, 0, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(255, 152, 0, 0); }
            100% { box-shadow: 0 0 0 0px rgba(255, 152, 0, 0); }
        }
    `
};

// The active focus handlers. renderTools() calls superFocus() again on
// every change, so the old handlers are removed first.
let onFocusIn: ((event: FocusEvent) => void) | null = null;
let onFocusOut: (() => void) | null = null;

function removeHandlers() {
    if (onFocusIn) document.removeEventListener('focusin', onFocusIn, true);
    if (onFocusOut) document.removeEventListener('focusout', onFocusOut, true);
    onFocusIn = null;
    onFocusOut = null;
}

export default function superFocus(enable = false) {
    let highlight = document.querySelector<HTMLElement>('.asw-super-focus-highlight');

    injectToolCSS({
        ...superFocusConfig,
        enable
    });

    removeHandlers();

    if (enable) {
        if (!highlight) {
            highlight = document.createElement('div');
            highlight.className = 'asw-super-focus-highlight';
            document.body.appendChild(highlight);
        }
        const $highlight = highlight;

        onFocusIn = (event: FocusEvent) => {
            const target = event.target as HTMLElement;

            // Ignore if focus is on the widget itself or hidden elements
            if (target.closest('.asw-widget') || target.closest('.asw-menu')) {
                $highlight.classList.remove('active');
                return;
            }

            const rect = target.getBoundingClientRect();

            // Add a bit of padding to the highlight
            const padding = 4;

            $highlight.style.width = `${rect.width + (padding * 2)}px`;
            $highlight.style.height = `${rect.height + (padding * 2)}px`;
            $highlight.style.top = `${rect.top - padding}px`;
            $highlight.style.left = `${rect.left - padding}px`;

            $highlight.classList.add('active');
        };

        onFocusOut = () => {
            // Hide the highlight until the next focusin
            $highlight.classList.remove('active');
        };

        document.addEventListener('focusin', onFocusIn, true);
        document.addEventListener('focusout', onFocusOut, true);
    } else if (highlight) {
        highlight.remove();
    }
}
