// The URL of the script file that loaded the widget. It is read once, while
// the bundle runs: document.currentScript is null after that, and it is
// always null for ES modules and inline scripts.
const currentScript = document.currentScript as HTMLScriptElement | null;
export const SCRIPT_URL: string | undefined = currentScript?.src || undefined;

// Resolves a path relative to the widget script, for example "fonts/x.woff2"
// next to ".../sienna.js". Returns undefined if the script URL is unknown.
export function resolveFromScript(path: string): string | undefined {
    if (!SCRIPT_URL) {
        return undefined;
    }

    try {
        return new URL(path, SCRIPT_URL).href;
    } catch {
        return undefined;
    }
}
