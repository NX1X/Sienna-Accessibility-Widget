import { injectToolCSS } from "../utils/cssGenerator";

export const magnifierConfig = {
    id: 'magnifier',
    enable: false,
    css: `
        .asw-magnifier-lens {
            position: fixed;
            width: 250px;
            height: 250px;
            border: 5px solid #444;
            border-radius: 50%;
            cursor: none;
            z-index: 10000001;
            box-shadow: 0 0 30px rgba(0,0,0,0.6), inset 0 0 10px rgba(0,0,0,0.2);
            pointer-events: none;
            display: none;
            overflow: hidden;
            background: white;
            transform: translate3d(0,0,0);
            backface-visibility: hidden;
        }

        .asw-magnifier-lens.active {
            display: block;
        }

        .asw-magnifier-mirror {
            position: absolute;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            transform-origin: 0 0;
            pointer-events: none;
        }

        /* Ensure images and text in mirror are sharp */
        .asw-magnifier-mirror * {
            image-rendering: -webkit-optimize-contrast;
            text-rendering: optimizeLegibility;
        }
    `
};

import isMobile from "../utils/isMobile";

// The active handlers. renderTools() calls magnifier() again on every
// change, so the old handlers are removed first.
let onMouseMove: ((e: MouseEvent) => void) | null = null;
let onMouseLeave: (() => void) | null = null;
let onSync: (() => void) | null = null;
// The pending animation frame of a mirror update, or 0.
let syncFrame = 0;

function removeHandlers() {
    if (onMouseMove) document.removeEventListener('mousemove', onMouseMove);
    if (onMouseLeave) document.removeEventListener('mouseleave', onMouseLeave);
    if (onSync) {
        window.removeEventListener('scroll', onSync);
        window.removeEventListener('resize', onSync);
    }
    if (syncFrame) cancelAnimationFrame(syncFrame);
    syncFrame = 0;
    onMouseMove = null;
    onMouseLeave = null;
    onSync = null;
}

export default function magnifier(enable = false) {
    if (enable && isMobile()) {
        enable = false;
    }

    let lens = document.querySelector<HTMLElement>('.asw-magnifier-lens');
    let mirror: HTMLElement | null = null;

    injectToolCSS({
        ...magnifierConfig,
        enable
    });

    removeHandlers();

    if (enable) {
        if (!lens) {
            lens = document.createElement('div');
            lens.className = 'asw-magnifier-lens';

            mirror = document.createElement('div');
            mirror.className = 'asw-magnifier-mirror';

            lens.appendChild(mirror);
            document.body.appendChild(lens);
        } else {
            mirror = lens.querySelector<HTMLElement>('.asw-magnifier-mirror');
        }
        const $lens = lens;

        // To create a true mirror, we clone the body's content (excluding the widget)
        const updateMirror = () => {
            if (!mirror) return;
            mirror.innerHTML = '';

            // Clone everything except the widget and menu to avoid hall-of-mirrors effect
            const content = document.body.cloneNode(true) as HTMLElement;
            const widgetToRemove = content.querySelector('.asw-widget, .asw-menu, .asw-magnifier-lens');
            if (widgetToRemove) widgetToRemove.remove();

            // Remove other transient accessibility elements if they exist
            content.querySelectorAll('.asw-super-focus-highlight, .asw-reading-guide').forEach(el => el.remove());

            // The copy is only a picture. Embedded frames and media would
            // load again, and play, in the copy.
            content.querySelectorAll('iframe, script, video, audio, object, embed').forEach(el => el.remove());

            mirror.appendChild(content);
        };

        const zoom = 2; // Zoom level

        // Initialize content
        updateMirror();

        onMouseMove = (e: MouseEvent) => {
            const x = e.clientX;
            const y = e.clientY;

            // Move the lens
            $lens.style.left = `${x - 125}px`;
            $lens.style.top = `${y - 125}px`;
            $lens.classList.add('active');

            if (mirror) {
                // The math: Move the mirror in the opposite direction, scaled
                // We want the point (x, y) to be at the center of the lens (125, 125)
                // Offset = (center_offset - position * zoom)
                const offsetX = 125 - (x * zoom);
                const offsetY = 125 - (y * zoom);

                mirror.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`;
            }
        };

        onMouseLeave = () => {
            $lens.classList.remove('active');
        };

        // Also update mirror on scroll or resize to keep it in sync. The
        // copy of the page is built at most once per animation frame.
        onSync = () => {
            if (syncFrame) return;
            syncFrame = requestAnimationFrame(() => {
                syncFrame = 0;
                updateMirror();
            });
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('scroll', onSync);
        window.addEventListener('resize', onSync);
    } else if (lens) {
        lens.remove();
    }
}
