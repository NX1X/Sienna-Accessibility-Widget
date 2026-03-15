import { getSettings } from "../storage";
import { injectToolCSS } from "../utils/cssGenerator";

const elementNodeNames: string[] = ["B", "STRONG", "I", "U", "EM", "MARK", "SUB", "SUP", "INS", "PRE", "ABBR"];
const blockElements = ["P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE", "DT", "DD", "DIV", "SECTION", "ARTICLE", "ASIDE"];

function isDark(color: string): boolean {
    const rgb = color.match(/\d+/g);
    if (!rgb || rgb.length < 3) return false;
    const r = parseInt(rgb[0]);
    const g = parseInt(rgb[1]);
    const b = parseInt(rgb[2]);
    // HSP color model brightness formula
    const hsp = Math.sqrt(0.299 * (r * r) + 0.587 * (g * g) + 0.114 * (b * b));
    return hsp < 127.5;
}

function getFullSentence(node: HTMLElement): string {
  if (!node) {
    return '';
  }

  // Handle images and svgs separately
  if (node.nodeName === 'IMG') {
    return (node as HTMLImageElement).alt || (node as HTMLImageElement).title || 'Image';
  }

  if (node.nodeName === 'SVG') {
    return node.getAttribute('aria-label') || node.querySelector('title')?.textContent || 'Graphic';
  }

  // If it's a block element or a container, we usually want to read its entire inner content
  // instead of looking for siblings.
  const isBlock = blockElements.includes(node.nodeName);
  
  if (isBlock) {
      // For containers, we might want to be careful not to read too much (like footer text)
      // but for standard blocks like P or H, innerText is perfect.
      return node.innerText?.trim().replace(/[ \n]+/g, ' ') || '';
  }

  let sentence = '';
  let prevNode: Node | null = node.previousSibling;
  let nextNode: Node | null = node.nextSibling;

  // Walk backwards to find start of "sentence" context for inline elements
  while (prevNode) {
    if (
      prevNode.nodeType === Node.TEXT_NODE ||
      elementNodeNames.includes(prevNode.nodeName)
    ) {
      const textContent = prevNode.textContent?.trim().replace(/[ \n]+/g, ' ');
      if (textContent) {
        sentence = textContent + ' ' + sentence;
      }
    } else {
        break; 
    }

    prevNode = prevNode.previousSibling;
  }

  sentence += node.innerText?.trim().replace(/[ \n]+/g, ' ') || node.textContent?.trim().replace(/[ \n]+/g, ' ') || '';

  // Walk forwards to find end of "sentence" context for inline elements
  while (nextNode) {
    if (
      nextNode.nodeType === Node.TEXT_NODE ||
      elementNodeNames.includes(nextNode.nodeName)
    ) {
      const textContent = nextNode.textContent?.trim().replace(/[ \n]+/g, ' ');
      if (textContent) {
        sentence += ' ' + textContent;
      }
    } else {
        break; 
    }

    nextNode = nextNode.nextSibling;
  }

  return sentence.trim();
}

let currentUtterance: SpeechSynthesisUtterance | null = null;
let lastHighlightedElement: HTMLElement | null = null;

function resetHighlight(element: HTMLElement | null) {
    if (element) {
        element.classList.remove('asw-reading');
        const orgColor = element.getAttribute('data-asw-orgColor');
        if (orgColor) {
            element.style.color = orgColor;
            element.removeAttribute('data-asw-orgColor');
        }
    }
}

function speakText(text: string, element: HTMLElement, highlight: boolean = true) {
  if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }

    resetHighlight(lastHighlightedElement);

    if (text) {
      const utterance = new SpeechSynthesisUtterance(text);
      const settings = getSettings();
      const lang = settings.lang || 'en';

      const voices = speechSynthesis.getVoices();
      
      // Prioritize female voices
      const femaleKeywords = ["female", "lady", "girl", "zira", "samantha", "victoria", "moira", "karen", "tessa", "alice"];
      const langVoices = voices.filter(v => v.lang.startsWith(lang));
      
      let matchingVoice = langVoices.find(v => 
          femaleKeywords.some(keyword => v.name.toLowerCase().includes(keyword))
      );

      if (!matchingVoice && langVoices.length > 0) {
          matchingVoice = langVoices[0];
      }

      if (matchingVoice) {
          utterance.voice = matchingVoice;
      }
      utterance.lang = lang;

      utterance.onstart = () => {
          if (highlight) {
              element.classList.add('asw-reading');
              
              // Contrast logic: if text is dark, make it white
              const computedStyle = window.getComputedStyle(element);
              const currentColor = computedStyle.color;
              if (isDark(currentColor)) {
                  element.setAttribute('data-asw-orgColor', element.style.color || '');
                  element.style.setProperty('color', '#ffffff', 'important');
              }
              lastHighlightedElement = element;
          }
      };

      utterance.onend = () => {
          if (highlight) resetHighlight(element);
      };

      utterance.onerror = () => {
          if (highlight) resetHighlight(element);
      };

      currentUtterance = utterance;
      speechSynthesis.speak(utterance);
    }
  } else {
    console.error('Sienna: Text-to-speech not supported in this browser.');
  }
}

export const screenReaderConfig = {
    id: 'screen-reader',
    enable: false,
    css: `
        .asw-reading {
            outline: 2px solid #ffeb3b !important;
            outline-offset: 2px !important;
            background-color: rgba(255, 235, 59, 0.45) !important;
            transition: outline 0.2s ease, background-color 0.2s ease !important;
            border-radius: 4px !important;
            box-shadow: 0 0 10px rgba(0,0,0,0.1) !important;
        }
    `
};

export default function screenReader(enable = false) {
  if (!('speechSynthesis' in window)) {
     if (enable) alert("Sorry, your browser does not support the Screen Reader feature (Speech Synthesis).");
     return;
  }

  injectToolCSS({
      ...screenReaderConfig,
      enable
  });

  if (enable) {
    speakText("Sienna Screen Reader Enabled", document.body, false);

    (window as any).__asw__onClickScreenReader = (event: MouseEvent) => {
      let clickedElement = event.target as HTMLElement;

      // Don't read if clicking on the widget itself or any of its children
      if (clickedElement.closest('.asw-menu') || clickedElement.closest('.asw-menu-btn') || clickedElement.closest('.asw-widget')) {
          return;
      }

      // Handle Stretched Link / Overlay Links
      if (clickedElement.nodeName === 'A' && (
          clickedElement.classList.contains('stretched-link') || 
          clickedElement.style.position === 'absolute' && (clickedElement.style.top === '0px' || clickedElement.style.inset === '0px')
      )) {
          const container = clickedElement.parentElement;
          if (container) {
              clickedElement = container;
          }
      }

      const ignoredElements = ["BODY", "HEAD", "HTML"];
      if (!ignoredElements.includes(clickedElement.nodeName)) {
        event.preventDefault();
        event.stopPropagation();
        
        const selectedText = getFullSentence(clickedElement);
        speakText(selectedText, clickedElement);
      }
    };

    document.addEventListener('click', (window as any).__asw__onClickScreenReader, true);
  } else {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }
    
    speakText("Sienna Screen Reader Disabled", document.body, false);

    resetHighlight(lastHighlightedElement);

    if ((window as any).__asw__onClickScreenReader) {
      document.removeEventListener('click', (window as any).__asw__onClickScreenReader, true);
      delete (window as any).__asw__onClickScreenReader;
    }
  }
}