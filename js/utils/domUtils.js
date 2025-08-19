export function createElement(tag, attrs = {}, text = '') {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    if (text) el.textContent = text;
    return el;
}

export function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
}
