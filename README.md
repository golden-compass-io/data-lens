Sure — here’s the **README.md** in raw Markdown format so you can copy it directly into a file:

---

# Data Lens – JSON Data Viewer

**Data Lens** is a lightweight, browser-based tool for visualizing, searching, filtering, sorting, and exporting JSON data.
It’s built with **vanilla JavaScript**, HTML, and CSS — no build tools or frameworks required.

## ✨ Features

* **Load JSON**:

    * Paste JSON into the textarea
    * Upload `.json` file

* **Automatic Table Rendering**:

    * Converts JSON objects/arrays into a sortable, searchable table
    * Supports nested objects (flattens keys into dot notation)

* **Search**:

    * Instant search across all columns with 300ms debounce

* **Sorting**:

    * Click table headers to sort ascending/descending
    * Works with strings, numbers, and dates

* **Column Management**:

    * Show/hide columns using checkboxes
    * **Select All / Unselect All** toggle
    * Updates table instantly

* **Duplicate Detection**:

    * Choose a column or entire row to detect duplicates
    * Highlights duplicate rows in the table
    * Badge showing **duplicate count**

* **Export**:

    * Export current (filtered) data to CSV

* **Responsive UI**:

    * Clean styling with buttons, dropdowns, and highlight animations

---

## 📂 Project Structure

```
data-lens/
│
├── index.html                # Main HTML page
├── css/
│   └── styles.css            # Compiled CSS (no SCSS needed)
├── js/
│   ├── main.js               # App entry point
│   ├── controllers/
│   │   └── appController.js  # Initializes app, handles UI events
│   ├── models/
│   │   └── dataModel.js      # Stores and processes data
│   ├── views/
│   │   ├── tableView.js      # Renders the table
│   │   └── columnControlsView.js (optional split) # Renders column controls
│   └── utils/
│       ├── domUtils.js       # DOM helper functions
│       ├── jsonUtils.js      # JSON validation & flattening
│       └── exportUtils.js    # CSV export function
│
└── README.md                 # This file
```

---

## 🚀 Getting Started

**Using Node.js (serve)**

```bash
npx serve
```

**Using Python**

```bash
python3 -m http.server 3080
```

Then open:

```
http://localhost:3080
```

---

## 🛠 How to Use

1. **Load Data**

    * Paste JSON in the textarea and click **Load Data**
    * Upload `.json` file

2. **Search**

    * Type in the search bar to filter rows

3. **Sort**

    * Click a column header to sort ascending/descending

4. **Toggle Columns**

    * Use checkboxes to hide/show columns
    * Click **Select All / Unselect All** to toggle all

5. **Check Duplicates**

    * Select a column or `(Entire Row)` from the dropdown
    * Duplicate rows will be highlighted
    * Badge shows how many duplicates were found

6. **Export**

    * Click **Export CSV** to download current table view as CSV

---

## 🎨 Styling

* Fully responsive layout
* Styled buttons, dropdowns, and checkboxes
* Duplicate rows are highlighted in light yellow
* Smooth animation when highlighting duplicates
* Hover effects on table headers

---

## 📄 License

MIT License – feel free to use, modify, and distribute.

---

## 👨‍💻 Author

Built with ❤️ using clean, modular JavaScript and CSS by Golden Compass. Website: [goldencompass.io](https://goldencompass.io)

---
