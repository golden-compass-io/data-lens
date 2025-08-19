import { createElement, clearNode } from '../utils/domUtils.js';
import { sortData, getData, findDuplicates } from '../models/dataModel.js';

let currentSort = { column: null, direction: null };
let visibleColumns = []; // new

export function renderTable(container) {
    const data = getData();
    clearNode(container);

    if (!data.length) {
        container.textContent = 'No data available.';
        return;
    }

    const allColumns = Object.keys(data[0]);

    const table = createElement('table', { class: 'data-table' });
    const thead = createElement('thead');
    const tbody = createElement('tbody');

    const duplicates = findDuplicates(window.duplicateCheckKey || '');

    // Headers
    const trHead = createElement('tr');
    allColumns.forEach(col => {
        if (!visibleColumns.includes(col)) return; // skip hidden columns
        const th = createElement('th', {}, col);
        if (currentSort.column === col) {
            th.classList.add(currentSort.direction);
        }
        th.addEventListener('click', () => {
            const newDirection = currentSort.column === col && currentSort.direction === 'asc' ? 'desc' : 'asc';
            currentSort = { column: col, direction: newDirection };
            sortData(col, newDirection);
            renderTable(container);
        });
        trHead.appendChild(th);
    });
    thead.appendChild(trHead);

    // Rows
    data.forEach((row,idx) => {
        const tr = createElement('tr');
        if (duplicates.has(idx)) {
            tr.classList.add('duplicate-row');
        }
        allColumns.forEach(col => {
            if (!visibleColumns.includes(col)) return;
            tr.appendChild(createElement('td', {}, row[col]));
        });
        tbody.appendChild(tr);
    });

    table.append(thead, tbody);
    container.appendChild(table);

    renderColumnControls();
}

export function setVisibleColumns(cols) {
    visibleColumns = cols;
}

export function getVisibleColumns() {
    return visibleColumns;
}

function renderToggleAllButton(container, allColumns, visible, tableContainer) {
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = visible.length === allColumns.length ? 'Unselect All' : 'Select All';

    toggleBtn.addEventListener('click', () => {
        const checkboxes = container.querySelectorAll('input[type="checkbox"]');
        const allCurrentlyChecked = Array.from(checkboxes).every(cb => cb.checked);

        setVisibleColumns(allCurrentlyChecked ? [] : [...allColumns]);
        renderTable(tableContainer);
        renderColumnControls(); // refresh UI
    });

    container.appendChild(toggleBtn);
}

function renderColumnCheckboxes(container, allColumns, visible, tableContainer) {
    allColumns.forEach(col => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = col;
        checkbox.checked = visible.includes(col);

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(col));
        container.appendChild(label);

        checkbox.addEventListener('change', () => {
            const selected = Array.from(container.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => cb.value);
            setVisibleColumns(selected);
            renderTable(tableContainer);
            renderColumnControls(); // refresh toggle label
        });
    });
}

function renderDuplicateSelector(container, allColumns, tableContainer) {
    const dupWrapper = document.createElement('div');
    dupWrapper.style.display = 'flex';
    dupWrapper.style.alignItems = 'center';
    dupWrapper.style.gap = '8px';
    dupWrapper.style.marginBottom = '8px';

    const dupLabel = document.createElement('label');
    dupLabel.textContent = 'Check duplicates by: ';

    const dupSelect = document.createElement('select');
    const entireOption = document.createElement('option');
    entireOption.value = '';
    entireOption.textContent = '(Entire Row)';
    dupSelect.appendChild(entireOption);

    allColumns.forEach(col => {
        const option = document.createElement('option');
        option.value = col;
        option.textContent = col;
        dupSelect.appendChild(option);
    });

    dupSelect.value = window.duplicateCheckKey || '';

    // Badge
    const dupBadge = document.createElement('span');
    dupBadge.className = 'duplicate-badge';

    function updateDuplicateBadge() {
        const count = findDuplicates(window.duplicateCheckKey || '').size;
        dupBadge.textContent = `${count} found`;
    }

    dupSelect.addEventListener('change', () => {
        window.duplicateCheckKey = dupSelect.value;
        renderTable(tableContainer);
        updateDuplicateBadge();
    });

    dupLabel.appendChild(dupSelect);
    dupWrapper.appendChild(dupLabel);
    dupWrapper.appendChild(dupBadge);
    container.prepend(dupWrapper);

    updateDuplicateBadge();
}

export function renderColumnControls() {
    const app = document.querySelector('.controls');
    const tableContainer = document.getElementById('table-container');

    let columnControls = document.getElementById('column-controls');
    if (!columnControls) {
        columnControls = Object.assign(document.createElement('section'), {
            id: 'column-controls',
            className: 'column-controls'
        });
        app.appendChild(columnControls);
    } else {
        columnControls.innerHTML = '';
    }

    let duplicateControls = document.getElementById('duplicate-controls');
    if (!duplicateControls) {
        duplicateControls = Object.assign(document.createElement('section'), {
            id: 'duplicate-controls',
            className: 'duplicate-controls'
        });
        tableContainer.parentNode.insertBefore(duplicateControls, tableContainer);
    } else {
        duplicateControls.innerHTML = '';
    }

    const data = getData();
    if (!data.length) return;

    const allColumns = Object.keys(data[0]);
    const visible = getVisibleColumns().length ? getVisibleColumns() : [];

    renderToggleAllButton(columnControls, allColumns, visible, tableContainer);
    renderColumnCheckboxes(columnControls, allColumns, visible, tableContainer);
    renderDuplicateSelector(duplicateControls, allColumns, tableContainer);
}

