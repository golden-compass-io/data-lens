import { flattenObject } from '../utils/jsonUtils.js';
import { renderColumnControls } from '../views/tableView.js';

let rawData = [];
let filteredData = [];

export function setData(data) {
    if (!Array.isArray(data)) {
        if (typeof data === 'object') {
            data = [data];
        } else {
            throw new Error('Data must be an object or array of objects');
        }
    }
    rawData = data.map(item => flattenObject(item));
    filteredData = [...rawData];
    renderColumnControls();
}

export function getData() {
    return filteredData;
}

export function searchData(query) {
    if (!query) {
        filteredData = [...rawData];
        return;
    }

    const lower = query.toLowerCase().trim();

    filteredData = rawData.filter(row =>
        Object.values(row).some(val => {
            // Convert everything to a clean lowercase string
            const text = String(val ?? "")
                .toLowerCase()
                .replace(/\s+/g, " ")  // normalize spaces
                .trim();

            // Simple partial match
            return text.includes(lower);
        })
    );
}

export function sortData(column, direction) {
    filteredData.sort((a, b) => {
        const valA = a[column];
        const valB = b[column];
        if (valA == null) return 1;
        if (valB == null) return -1;
        if (typeof valA === 'number' && typeof valB === 'number') {
            return direction === 'asc' ? valA - valB : valB - valA;
        }
        return direction === 'asc'
            ? String(valA).localeCompare(String(valB))
            : String(valB).localeCompare(String(valA));
    });
}

export function findDuplicates(duplicateKey = '') {
    const data = getData();
    const seen = new Map();
    const duplicates = new Set();

    data.forEach((row, index) => {
        const key = duplicateKey
            ? row[duplicateKey]
            : JSON.stringify(row);

        if (seen.has(key)) {
            duplicates.add(index);
            duplicates.add(seen.get(key));
        } else {
            seen.set(key, index);
        }
    });

    return duplicates;
}

