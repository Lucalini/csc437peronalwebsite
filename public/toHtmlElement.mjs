/**
 * Converts an HTML string into a single DOM element.
 *
 * Usage:
 *   import { toHtmlElement } from "./toHtmlElement.mjs";
 *   const el = toHtmlElement(`<div>Hello</div>`);
 *   document.body.append(el);
 *
 * The HTML string should contain exactly one root element.
 * If there are multiple root elements, only the first is returned.
 */
export function toHtmlElement(htmlString) {
    const template = document.createElement("template");
    template.innerHTML = htmlString.trim();
    return template.content.firstElementChild;
}
