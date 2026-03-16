export const ALL_SELECTOR = ['', '*:not(.material-icons,.asw-menu,.asw-menu *)']

export const LINKS_SELECTOR = ["a[href]"];

export const HEADER_SELECTORS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', '.wsite-headline', '.wsite-content-title']

export const TEXT_SELECTORS = [...HEADER_SELECTORS , 'img', 'p', 'i', 'svg', 'a', 'button:not(.asw-btn)', 'label', 'li', 'ol'];

export const IMAGE_SELECTORS = ['img', 'svg', '[role="img"]'];

export const LANDMARK_SELECTORS = ['nav', 'main', 'footer', 'aside', 'header', '[role="navigation"]', '[role="main"]', '[role="contentinfo"]', '[role="complementary"]', '[role="banner"]'];