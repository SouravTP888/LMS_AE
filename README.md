# Track-Based LMS Automation Engine

A modern, production-ready Learning Management System (LMS) automation engine dashboard that demonstrates student onboarding, automated learning track assignment, sequential module unlocking, self-paced progress cascades, and analytic distributions.

This application runs entirely client-side, making it compatible with static hosting environments such as **GitHub Pages**, **Vercel**, or **Netlify**, with full state persistence inside browser `localStorage`.

---

## 🚀 Key Features

### 1. Unified Dashboard
- Core metrics tracking: Total Students, Completed Tracks, Active Tracks, and Completed Lessons.
- Real-time **Upcoming Unlocks** listing highlighting active students with exactly **1 lesson left** in their current module.
- Interactive analytics diagrams rendering progress distributions, track popularity, monthly enrollment growth, status mappings, and track completion percentages.

### 2. Learning Tracks Management
- Pre-configured pathways:
  1. **Frontend Development**
  2. **Backend Development**
  3. **Full Stack Development**
  4. **Data Science**
  5. **AI & Machine Learning**
- Detailed module breakdowns detailing estimated study durations and lessons checklists.

### 3. Student Management (CRUD)
- Enroll students and select their academic interests.
- Update profile emails, names, or learning statuses.
- Delete records.
- Live directory filtering by assigned track, completion status, or name/email search.
- **Export Data:** Download the active student list as a standard `.csv` spreadsheet file.

### 4. Automation & Sequential Unlock Engine
- **Interest Auto-Assignment:** Assigns a matching learning track on enrollment by scanning tags against weighted keywords.
- **Sequential Block Locking:** Locks subsequent modules. A student cannot view or check off lessons in Module 02 until Module 01 hits exactly 100% completion.
- **Automated Progression:** Unlocks lessons in order, calculates completions dynamically, and generates unique serial completion badges upon track completion.
- **Visual Flow Diagram:** A step-by-step interactive SVG mapping node updates with CSS glowing path animations.
- **Live Simulator Console:** Manual test triggers to simulate enrollment of random users or auto-complete lessons to view log cascades.

---

## 🛠 Tech Stack

- **Core Framework:** React 19 + Vite 8
- **Styling system:** Tailwind CSS v4 (using the `@tailwindcss/vite` compiler plugin, CSS-first config)
- **Routing:** React Router v7 (`HashRouter` to prevent 404 router mismatch on static servers)
- **Persistence:** Local Storage API (syncs students database and transaction logs)
- **Analytics:** Recharts (Responsive chart visualisers)
- **Icons:** Lucide React
- **Typography:** Outfit (Google Fonts)

---

## 📁 Repository Structure

```text
src/
 ├── assets/          # Static template assets
 ├── components/      # Reusable visual components
 │    ├── ActivityTimeline.jsx # Visual timeline of automated actions
 │    ├── FlowDiagram.jsx      # SVG workflow diagram with stroke dash animations
 │    ├── Layout.jsx           # Master layout wrapper with sidebar & theme controls
 │    ├── Loader.jsx           # Skeletons, full page spinners, and empty states
 │    ├── StatCard.jsx         # Dashboard numerical indicators
 │    ├── StudentModal.jsx     # Interactive track roadmaps & lesson progression console
 │    └── Toast.jsx            # Toast alerts manager
 ├── context/         # Central state engine
 │    └── LmsContext.jsx       # State management, local storage, and automation logic
 ├── data/            # Static config & mock assets
 │    ├── mockStudents.js      # Dynamic generator for 50 diverse student records
 │    └── tracksData.js        # Config defining tracks, modules, and lessons
 ├── hooks/           # Custom hook helpers
 │    └── useLms.js            # Consumer hook for LmsContext
 ├── pages/           # View pages
 │    ├── About.jsx            # System architecture specs and diagrams
 │    ├── Automation.jsx       # Workflow visual map & terminal log sandbox
 │    ├── Dashboard.jsx        # Stats panels & Recharts graphics
 │    ├── Home.jsx             # Hero landing page
 │    ├── Students.jsx         # CRUD student table & interest checklists
 │    └── Tracks.jsx           # General curriculum guide
 ├── utils/           # Helper scripts
 │    └── csvExporter.js       # Student records to CSV exporter
 ├── App.jsx          # Route mappings
 └── main.jsx         # Strict mode setup & DOM rendering mount
```

---

## ⚙️ Core Automation Algorithms

### 1. Interest Assignment Logic
The engine scans keywords entered during enrollment, mapping overlap scoring weights against preloaded track profiles:
```javascript
const trackWeights = {
  frontend: ["html", "css", "javascript", "react", "design", "ui", "ux", "frontend"],
  backend: ["node", "express", "database", "postgres", "mongodb", "sql", "api"],
  // ...
};
```
The track with the highest matches is automatically assigned.

### 2. Sequential Unlocking Logic
Module `isUnlocked` evaluations run dynamically:
```javascript
const isUnlocked = mIdx === 0 || track.modules[mIdx - 1].lessons.every(
  lesson => completedLessons.includes(lesson.id)
);
```
Lessons inside a module are unlocked sequentially; a student can only complete a lesson if all prior lessons are checked off.

### 3. Dynamic Progress Cascades
Completion rates are computed at render time rather than hardcoded in databases, ensuring UI updates instantly when checklists change.

---

## 💻 Local Setup Instructions

### Prerequisites
Ensure you have **Node.js (v18+)** installed.

### 1. Clone & Enter Directory
```bash
cd LMS-E
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build Production Bundle
```bash
npm run build
```
This generates a portable static folder in `./dist` with relative asset links configured.

---

## 🌐 Production Deployment (GitHub Pages)

This project is configured with `gh-pages` and relative base assets (`base: './'`), allowing direct builds and publications.

### Step-by-Step Deployment:

1. **Set Up Remote URL:**
   Ensure your local project is linked to your GitHub repository:
   ```bash
   git init
   git remote add origin https://github.com/your-username/repository-name.git
   ```

2. **Run Deployment Script:**
   Execute the automated deployment scripts:
   ```bash
   npm run deploy
   ```
   This will run `npm run build` first to compile production assets, then copy the output into the `gh-pages` branch, uploading it to GitHub.

3. **Enable Pages in GitHub Settings:**
   - Open your repository on GitHub.
   - Navigate to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, ensure it is set to **Deploy from a branch**.
   - Under **Branch**, select `gh-pages` (root).
   - Your application will be live at `https://your-username.github.io/repository-name/` within a few minutes.
