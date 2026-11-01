export default function isDark(color: string): boolean {
    const rgb = color.match(/\d+/g);
    if (!rgb || rgb.length < 3) return false;
    const r = Number.parseInt(rgb[0], 10);
    const g = Number.parseInt(rgb[1], 10);
    const b = Number.parseInt(rgb[2], 10);
    // HSP color model brightness formula
    const hsp = Math.sqrt(0.299 * (r * r) + 0.587 * (g * g) + 0.114 * (b * b));
    return hsp < 127.5;
}