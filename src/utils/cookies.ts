// The cookie is only a fallback for when localStorage throws.

// 365 days, in seconds.
export const COOKIE_MAX_AGE = 31536000;

// Returns the decoded value of the cookie, or null if it is missing or
// cannot be read. Each cookie is decoded on its own, so one bad cookie on
// the page does not stop the others.
export function getCookie(name: string): string | null {
    let cookies: string;
    try {
        cookies = document.cookie;
    } catch {
        // For example a sandboxed iframe: document.cookie throws.
        return null;
    }

    for (const part of cookies.split(';')) {
        const eq = part.indexOf('=');
        if (eq < 0 || part.slice(0, eq).trim() !== name) {
            continue;
        }
        const value = part.slice(eq + 1).trim();
        try {
            return decodeURIComponent(value);
        } catch {
            // Not valid percent-encoding (URIError).
            return null;
        }
    }
    return null;
}

function isSecure(): boolean {
    return location.protocol === 'https:' || window.isSecureContext === true;
}

export function setCookie(name: string, value: string, maxAge: number = COOKIE_MAX_AGE) {
    const secure = isSecure() ? '; Secure' : '';
    try {
        document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
    } catch {
        // Nothing can be stored. The settings last until the page closes.
    }
}

export function deleteCookie(name: string) {
    setCookie(name, '', 0);
}
