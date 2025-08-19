export function validateJSON(raw) {
    try {
        return { data: JSON.parse(raw), error: null };
    } catch (e) {
        return { data: null, error: e.message };
    }
}

export function flattenObject(obj, parentKey = '', result = {}) {
    for (let key in obj) {
        const newKey = parentKey ? `${parentKey}.${key}` : key;
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            flattenObject(obj[key], newKey, result);
        } else {
            result[newKey] = obj[key];
        }
    }
    return result;
}
