import { injectToolCSS } from "../utils/cssGenerator";

export const pageStructureConfig = {
    id: 'page-structure',
    enable: false,
    css: `
        .asw-structure-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80%;
            max-width: 600px;
            max-height: 80vh;
            background: #fff;
            z-index: 1000001;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            font-family: sans-serif;
            color: #333;
        }
        .asw-structure-header {
            padding: 20px;
            background: #0848ca;
            color: #fff;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .asw-structure-title {
            font-weight: bold;
            font-size: 20px;
        }
        .asw-structure-close {
            cursor: pointer;
            font-size: 28px;
            line-height: 1;
        }
        .asw-structure-content {
            padding: 24px;
            overflow-y: auto;
            flex: 1;
        }
        .asw-structure-section {
            margin-bottom: 30px;
        }
        .asw-structure-section-title {
            font-size: 16px;
            font-weight: bold;
            text-transform: uppercase;
            color: #555;
            margin-bottom: 15px;
            border-bottom: 2px solid #eee;
            padding-bottom: 8px;
        }
        .asw-structure-item {
            padding: 12px 16px;
            margin: 6px 0;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.2s, box-shadow 0.2s;
            display: flex;
            align-items: center;
            gap: 12px;
            outline: none;
        }
        .asw-structure-item:hover, .asw-structure-item:focus {
            background: #f0f7ff;
            color: #0848ca;
            box-shadow: 0 2px 8px rgba(8, 72, 202, 0.15);
        }
        .asw-structure-tag {
            font-size: 11px;
            background: #e9ecef;
            padding: 3px 8px;
            border-radius: 6px;
            color: #495057;
            font-family: monospace;
            font-weight: bold;
        }
        .asw-structure-text {
            font-size: 16px;
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .asw-structure-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1000000;
        }
    `
};

export default function pageStructure(enable = false) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.asw-structure-modal');
    const existingOverlay = document.querySelector('.asw-structure-overlay');
    if (existingModal) existingModal.remove();
    if (existingOverlay) existingOverlay.remove();

    if (!enable) return;

    injectToolCSS({
        ...pageStructureConfig,
        enable: true
    });

    const overlay = document.createElement('div');
    overlay.className = 'asw-structure-overlay';

    const modal = document.createElement('div');
    modal.className = 'asw-structure-modal';

    const header = document.createElement('div');
    header.className = 'asw-structure-header';
    header.innerHTML = `
        <div class="asw-structure-title">Page Structure</div>
        <div class="asw-structure-close">&times;</div>
    `;

    const content = document.createElement('div');
    content.className = 'asw-structure-content';

    // Scan for Headings
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    if (headings.length > 0) {
        const section = createSection('Headings');
        headings.forEach(h => {
            section.appendChild(createItem(h.nodeName, h.textContent || 'Untitled', () => scrollToElement(h as HTMLElement)));
        });
        content.appendChild(section);
    }

    // Scan for Landmarks
    const landmarks = Array.from(document.querySelectorAll('nav, main, footer, aside, header, [role="navigation"], [role="main"], [role="contentinfo"], [role="complementary"], [role="banner"]'));
    if (landmarks.length > 0) {
        const section = createSection('Landmarks');
        landmarks.forEach(l => {
            const label = l.getAttribute('aria-label') || l.nodeName.toLowerCase();
            section.appendChild(createItem('Landmark', label, () => scrollToElement(l as HTMLElement)));
        });
        content.appendChild(section);
    }

    // Scan for Links
    const links = Array.from(document.querySelectorAll('a[href]')).filter(a => a.textContent?.trim());
    if (links.length > 0) {
        const section = createSection('Links');
        // Limit to first 20 links or unique ones to avoid overwhelming
        links.slice(0, 30).forEach(a => {
            section.appendChild(createItem('Link', a.textContent || 'Link', () => scrollToElement(a as HTMLElement)));
        });
        content.appendChild(section);
    }

    modal.appendChild(header);
    modal.appendChild(content);

    document.body.appendChild(overlay);
    document.body.appendChild(modal);

    header.querySelector('.asw-structure-close')?.addEventListener('click', () => {
        modal.remove();
        overlay.remove();
        // We don't save the "disabled" state to settings here because this tool is a "trigger" tool
        // Ideally, the menu should just unselect it.
    });

    overlay.addEventListener('click', () => {
        modal.remove();
        overlay.remove();
    });
}

function createSection(title: string) {
    const div = document.createElement('div');
    div.className = 'asw-structure-section';
    div.innerHTML = `<div class="asw-structure-section-title">${title}</div>`;
    return div;
}

function createItem(tag: string, text: string, onClick: () => void) {
    const div = document.createElement('div');
    div.className = 'asw-structure-item';
    div.setAttribute('tabindex', '0');
    div.setAttribute('role', 'button');
    div.innerHTML = `
        <span class="asw-structure-tag">${tag}</span>
        <span class="asw-structure-text">${text}</span>
    `;
    
    const handler = () => {
        onClick();
        document.querySelector('.asw-structure-modal')?.remove();
        document.querySelector('.asw-structure-overlay')?.remove();
    };

    div.addEventListener('click', handler);
    div.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler();
        }
    });
    return div;
}

function scrollToElement(el: HTMLElement) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Flash the element?
    const originalOutline = el.style.outline;
    el.style.outline = '4px solid #0848ca';
    setTimeout(() => {
        el.style.outline = originalOutline;
    }, 2000);
}
