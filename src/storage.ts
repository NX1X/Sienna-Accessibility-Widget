import { deleteCookie, getCookie, setCookie } from "./utils/cookies";

// The fallback cookie has the __Host- prefix: the browser accepts it only
// with Secure, Path=/ and no Domain, so a sibling subdomain cannot set it.
// Releases before 2.1.0-nx1x.2 used the plain key as the cookie name.
const cookieName = (key: string) => `__Host-${key}`;

export function saveStorageData(key: string, value: unknown) {
    const jsonValue = JSON.stringify(value);

    try {
        localStorage.setItem(key, jsonValue);
    } catch {
        setCookie(cookieName(key), jsonValue);
    }
}

function parse(data: string | null): unknown {
    try {
        // String() keeps the old result: null parses as null, "" throws.
        return JSON.parse(String(data));
    } catch {
        return {};
    }
}

function readCookie(key: string): unknown {
    const current = getCookie(cookieName(key));
    if (current !== null) {
        return parse(current);
    }

    // Read the old cookie once, then move it to the new name.
    const legacy = getCookie(key);
    if (legacy === null) {
        return null;
    }
    const value = parse(legacy);
    setCookie(cookieName(key), JSON.stringify(value));
    deleteCookie(key);
    return value;
}

export function getStorageData(key: string): unknown {
    let data: string | null;

    try {
        data = localStorage.getItem(key);
    } catch {
        return readCookie(key);
    }

    return parse(data);
}
