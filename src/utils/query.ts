// Returns the first element that matches the selector. The widget templates
// are static, so a missing element is a bug: throw instead of returning null.
export default function query<T extends Element = HTMLElement>(root: ParentNode, selector: string): T {
    const el = root.querySelector<T>(selector);

    if (!el) {
        throw new Error(`Sienna: no element matches "${selector}"`);
    }

    return el;
}
