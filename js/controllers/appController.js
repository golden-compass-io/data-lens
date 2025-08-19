import { validateJSON } from '../utils/jsonUtils.js';
import { setData, searchData, getData } from '../models/dataModel.js';
import { renderTable, renderColumnControls } from '../views/tableView.js';
import { exportToCSV } from '../utils/exportUtils.js';

export function initApp() {
    const jsonInput = document.getElementById('json-input');
    const fileInput = document.getElementById('file-input');
    const loadBtn = document.getElementById('load-btn');
    const searchInput = document.getElementById('search-input');
    const exportBtn = document.getElementById('export-btn');
    const errorMsg = document.getElementById('error-msg');
    const tableContainer = document.getElementById('table-container');

    function loadData(data) {
        setData(data);
        renderTable(tableContainer);
        renderColumnControls(); // show column checkboxes after loading
    }

    loadBtn.addEventListener('click', () => {
        const { data, error } = validateJSON(jsonInput.value);
        if (error) {
            errorMsg.textContent = `Invalid JSON: ${error}`;
            return;
        }
        errorMsg.textContent = '';
        loadData(data);
    });

    fileInput.addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = evt => {
            const { data, error } = validateJSON(evt.target.result);
            if (error) {
                errorMsg.textContent = `Invalid JSON: ${error}`;
                return;
            }
            errorMsg.textContent = '';
            loadData(data);
        };
        reader.readAsText(file);
    });

    let debounceTimer;
    searchInput.addEventListener('input', e => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            searchData(e.target.value);
            renderTable(tableContainer);
        }, 300);
    });

    exportBtn.addEventListener('click', () => {
        const data = getData();
        if (!data.length) {
            alert('No data to export.');
            return;
        }
        exportToCSV(data);
    });
}
