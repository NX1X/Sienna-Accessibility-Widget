// types/global.d.ts

declare global {
  interface Window {
    __asw__onScrollReadableGuide?: (event: MouseEvent) => void;
    SiennaPlugin?: {
      changeLanguage: (newLang?: string | null) => void;
    };
  }
}

export {};
