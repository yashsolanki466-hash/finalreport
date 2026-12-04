# NGS Interim Report Builder — User Guide (How to Use the UI)

Welcome! This guide explains how to navigate, input data, and generate reports using the **NGS Interim Report Automator**'s new clean, top navbar-driven user interface.

---

## 🧭 Navigating the Workspace

The application is structured sequentially to lead you through the report configuration process. 

1. **Top Navbar:** Use the navbar links at the top of the page to jump directly to any configuration section. On mobile or smaller screens, swipe horizontally to view all tabs.
2. **Sticky Footer Navigation:** Use the **`← Back`** and **`Next Section →`** buttons at the bottom of the screen to move step-by-step through the report setup.
3. **Workspace Reset:** Click the **`Reset`** button in the top-right corner to clear the current workspace and reload/initialize another folder.

---

## 🛠️ Step-by-Step UI Instructions

### Step 1: Initialize Workspace
* **Desktop Mode:** Drag and drop a folder containing project files, or click to browse. The app matches files and loads any saved JSON configuration automatically.
* **Web Mode:** Click **"Start Empty Project"**, **"Load Demo Data"**, or drag/upload a Qubit spreadsheet to get started.

### Step 2: Project Info
* Fill in project metadata fields: Project ID, Client Name, Institution, Reference Genome, read length, and platforms.
* Scroll down to **Branding & Headers**:
  * Upload your organization's logo (`Header Logo`) and any secondary collaborator logos.
  * Adjust custom header/footer strings and turn off standard watermarks if necessary.

### Step 3: Lane Mapping (Isolated Tab)
* *This page is located between Project Info and Sample Information.*
* Use this space to structure your Agarose Gel lane designations.
* Click **"+ Add Lane"** to append new rows, or **"+ Col"** to add extra custom metadata columns.
* Click **"Import Lane Map Excel"** to parse a lane-map spreadsheet directly.

### Step 4: Sample Information (Qubit Table)
* Bind RNA quantification data here.
* Click **"Paste from Excel"** to copy-paste spreadsheet columns, or click **"Import CSV"**.
* Map column headers (Sample ID, concentration, volume) to the input rows using the drop-down selector menus.

### Step 5: Static Content (Method Text)
* Select a standard workflow template from the dropdown (e.g., KAPA, Ribo-depletion, 16S, etc.) to auto-populate method descriptions.
* Directly edit text textareas for RNA isolation, library prep, cluster generation, and final conclusions.

### Step 6: QC Images & TapeStation
* **Agarose Gel Mapping:** Choose Gel Image 1 and optional Gel Image 2 from scanned folder files, or upload them directly.
* **TapeStation Profiles:** Add, caption, and assign screen-tapes for samples. Click **"Upload Profiles"** to bulk-import multiple images sequentially.

### Step 7: Report Preview
* View a live EJS compiled visual layout inside the browser.
* Toggle the checkmarks to hide/show specific pages.
* Drag or click navigation buttons to re-order the pages.

### Step 8: Export Report
* Click **"Print / Save Report as PDF"** or **"Generate DOCX"** to build the files.
* If accessing remotely via a network link, download buttons will appear under **"Download Your Files"** once generation completes.
* **IMPORTANT:** Click **"Download Wet Lab JSON"** to save your input state to your local computer. Upload this JSON file next time to instantly resume your work!
