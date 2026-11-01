import { getCookie, setCookie } from "./utils/cookies";

export function saveStorageData(key: string, value: unknown) {
    const jsonValue = JSON.stringify(value);

    try {
        localStorage.setItem(key, jsonValue);
    } catch (e) {
        console.error(e);
        setCookie(key, jsonValue);
    }
}

export function getStorageData(key: string) {
    let data: string | null;

    try {
        data = localStorage.getItem(key);
    } catch (e) {
        console.error(e);
        data = getCookie(key);
    }

    try {
        // String() keeps the old result: null parses as null, "" throws.
        return JSON.parse(String(data));
    } catch (e) {
        console.error(e);
        return {};
    }
}