export function getCookie(cname:string) {
    const name = cname + "=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
        c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
    }
    }
    return "";
}

// Without exdays the cookie is a session cookie. Before, a missing exdays
// wrote "expires=Invalid Date", which browsers ignore, so the result is the same.
export function setCookie(cname:string, cvalue:string, exdays?:number) {
    let expires = "";
    if (exdays !== undefined) {
        const d = new Date();
        d.setTime(d.getTime() + (exdays*24*60*60*1000));
        expires = ";expires=" + d.toUTCString();
    }
    document.cookie = cname + "=" + cvalue + expires + ";path=/";
}