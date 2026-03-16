import { injectToolCSS } from "../utils/cssGenerator";
import { t } from "../i18n";
import targetIcon from "../icons/targetIcon";

export const pageStructureConfig = {
    id: 'page-structure',
    enable: false,
    css: `
        .asw-structure-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 700px;
            max-height: 85vh;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(20px);
            z-index: 1000001;
            box-shadow: 0 20px 50px rgba(0,0,0,0.2);
            border-radius: 24px;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            font-family: inherit;
            color: #1a1a1a;
            border: 1px solid rgba(255,255,255,0.3);
        }
        .asw-structure-header {
            padding: 24px 30px;
            background: linear-gradient(135deg, #0848ca 0%, #002D80 100%);
            color: #fff;
            display: flex;
            justify-content: space-between;
            align-items: center; 
        }
        .asw-structure-title {
            font-weight: 700;
            font-size: 22px;
            letter-spacing: -0.02em;
        }
        .asw-structure-close {
            cursor: pointer;
            font-size: 32px;
            line-height: 1;
            opacity: 0.8;
            transition: opacity 0.2s;
            background: transparent;
            border: none;
            color: inherit;
            padding: 0;
        }
        .asw-structure-close:hover {
            opacity: 1;
        }
        .asw-structure-content {
            padding: 0;
            overflow: hidden;
            flex: 1;
            display: flex;
            flex-direction: column;
        }
        .asw-tabs-nav {
            display: flex;
            background: #f8f9fa;
            border-bottom: 1px solid rgba(0,0,0,0.05);
            padding: 0 20px 0;
            gap: 5px;
        }
        .asw-tab-btn {
            padding: 12px 20px;
            border: none;
            background: transparent;
            font-size: 14px;
            font-weight: 600;
            color: #666;
            cursor: pointer;
            border-radius: 12px 12px 0 0;
            transition: all 0.2s;
            position: relative;
        }
        .asw-tab-btn:hover {
            color: #0848ca;
            background: rgba(8, 72, 202, 0.05);
        }
        .asw-tab-btn.asw-active {
            color: #0848ca;
            background: #fff;
            box-shadow: 0 -2px 10px rgba(0,0,0,0.02);
        }
        .asw-tab-btn.asw-active::after {
            content: '';
            position: absolute;
            bottom: -1px;
            left: 0;
            right: 0;
            height: 2px;
            background: #0848ca;
        }
        .asw-tab-panels {
            flex: 1;
            height: 400px;
            overflow-y: auto;
            padding: 20px 30px 30px;
        }
        .asw-tab-content {
            display: block;
        }
        .asw-tab-content.asw-hidden {
            display: none;
        }
        .asw-structure-section {
            margin-bottom: 0;
        }
        .asw-structure-item {
            padding: 16px 20px;
            margin: 10px 0;
            border-radius: 12px;
            cursor: pointer;
            transition: background 0.2s, border-color 0.2s, transform 0.2s, box-shadow 0.2s;
            display: flex;
            align-items: center;
            gap: 15px;
            outline: none;
            background: #fff;
            box-shadow: 0 2px 8px rgba(0,0,0,0.02);
            border: 1px solid rgba(0,0,0,0.05);
            width: 100%;
            text-align: left;
            box-sizing: border-box;
        }
        .asw-structure-item:hover, .asw-structure-item:focus {
            background: #f0f7ff;
            border-color: rgba(8, 72, 202, 0.2);
            box-shadow: 0 8px 20px rgba(8, 72, 202, 0.1);
        }
        @media (prefers-reduced-motion: no-preference) {
            .asw-structure-item:hover, .asw-structure-item:focus {
                transform: translateY(-2px);
            }
        }
        .asw-structure-tag {
            font-size: 11px;
            background: #f1f3f5;
            padding: 3px 8px;
            border-radius: 6px;
            color: #495057;
            font-family: inherit;
            font-weight: 700;
            text-transform: uppercase;
        }
        .asw-structure-text {
            font-size: 16px;
            font-weight: 500;
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: #333;
        }
        .asw-structure-target-icon {
            color: #0848ca;
            opacity: 0.5;
            transition: opacity 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .asw-structure-item:hover .asw-structure-target-icon {
            opacity: 1;
        }
        .asw-structure-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 4, 34, 0.3);
            backdrop-filter: blur(8px);
            z-index: 1000000;
        }
    `
};

export default function pageStructure(enable = false) {
    if (!enable) {
        return;
    }

    injectToolCSS({
        ...pageStructureConfig,
        enable: true
    });

    const overlay = document.createElement('div');
    overlay.className = 'asw-structure-overlay';

    const modal = document.createElement('div');
    modal.className = 'asw-structure-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'asw-structure-title');

    const header = document.createElement('div');
    header.className = 'asw-structure-header';
    header.innerHTML = `
        <div id="asw-structure-title" class="asw-structure-title">${t('Page Structure')}</div>
        <button class="asw-structure-close" aria-label="${t('Close')}">&times;</button>
    `;

    const content = document.createElement('div');
    content.className = 'asw-structure-content';

    const tabsNav = document.createElement('div');
    tabsNav.className = 'asw-tabs-nav';
    tabsNav.setAttribute('role', 'tablist');

    const panelsContainer = document.createElement('div');
    panelsContainer.className = 'asw-tab-panels';

    const sections: { id: string, name: string, element: HTMLElement }[] = [];

    // Scan for Headings
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
    if (headings.length > 0) {
        const section = createSection();
        headings.forEach(h => {
            section.appendChild(createItem(h.nodeName, h.textContent || 'Untitled', () => scrollToElement(h as HTMLElement)));
        });
        sections.push({ id: 'headings', name: t('Headings'), element: section });
    }

    // Scan for Landmarks
    const landmarks = Array.from(document.querySelectorAll('nav, main, footer, aside, header, [role="navigation"], [role="main"], [role="contentinfo"], [role="complementary"], [role="banner"]'));
    if (landmarks.length > 0) {
        const section = createSection();
        landmarks.forEach(l => {
            const label = l.getAttribute('aria-label') || l.nodeName.toLowerCase();
            section.appendChild(createItem('Landmark', label, () => scrollToElement(l as HTMLElement)));
        });
        sections.push({ id: 'landmarks', name: t('Landmarks'), element: section });
    }

    // Scan for Links
    const links = Array.from(document.querySelectorAll('a[href]')).filter(a => a.textContent?.trim());
    if (links.length > 0) {
        const section = createSection();
        links.slice(0, 30).forEach(a => {
            section.appendChild(createItem('Link', a.textContent || 'Link', () => scrollToElement(a as HTMLElement)));
        });
        sections.push({ id: 'links', name: t('Links'), element: section });
    }

    // Create Tabs and Panels
    sections.forEach((s, index) => {
        const btn = document.createElement('button');
        btn.id = `asw-tab-${s.id}`;
        btn.className = 'asw-tab-btn' + (index === 0 ? ' asw-active' : '');
        btn.textContent = s.name;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        btn.setAttribute('aria-controls', `asw-panel-${s.id}`);

        const panel = document.createElement('div');
        panel.id = `asw-panel-${s.id}`;
        panel.className = 'asw-tab-content' + (index === 0 ? '' : ' asw-hidden');
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', btn.id);
        panel.appendChild(s.element);

        btn.addEventListener('click', () => {
            // Deactivate all
            modal.querySelectorAll('.asw-tab-btn').forEach(b => {
                b.classList.remove('asw-active');
                b.setAttribute('aria-selected', 'false');
            });
            modal.querySelectorAll('.asw-tab-content').forEach(p => p.classList.add('asw-hidden'));

            // Activate current
            btn.classList.add('asw-active');
            btn.setAttribute('aria-selected', 'true');
            panel.classList.remove('asw-hidden');
        });

        tabsNav.appendChild(btn);
        panelsContainer.appendChild(panel);
    });

    content.appendChild(tabsNav);
    content.appendChild(panelsContainer);

    modal.appendChild(header);
    modal.appendChild(content);

    document.body.appendChild(overlay);
    document.body.appendChild(modal);

    const closeHandler = () => {
        modal.remove();
        overlay.remove();
    };

    header.querySelector('.asw-structure-close')?.addEventListener('click', closeHandler);
    overlay.addEventListener('click', closeHandler);
}

function createSection() {
    const div = document.createElement('div');
    div.className = 'asw-structure-section';
    return div;
}

function createItem(tag: string, text: string, onClick: () => void) {
    const btn = document.createElement('button');
    btn.className = 'asw-structure-item';
    btn.innerHTML = `
        <span class="asw-structure-tag">${tag}</span>
        <span class="asw-structure-text">${text}</span>
        <span class="asw-structure-target-icon">${targetIcon}</span>
    `;

    const handler = () => {
        onClick();
        document.querySelector('.asw-structure-modal')?.remove();
        document.querySelector('.asw-structure-overlay')?.remove();
    };

    btn.addEventListener('click', handler);
    return btn;
}

function scrollToElement(el: HTMLElement) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const originalOutline = el.style.outline;
    const originalTransition = el.style.transition;

    el.style.transition = 'outline 0.2s ease';
    el.style.outline = '4px solid #0848ca';
    el.style.outlineOffset = '2px';

    setTimeout(() => {
        el.style.outline = originalOutline;
        setTimeout(() => {
            el.style.transition = originalTransition;
        }, 200);
    }, 2000);
}
