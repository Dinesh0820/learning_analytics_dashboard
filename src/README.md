# Learning Analytics Dashboard

This project is a Learning Analytics Dashboard built as part of a UI assignment.  
It visualizes learner data, assessment performance, and district-level rankings using interactive charts.  
The UI closely matches the provided reference image and supports year-based data switching and light/dark themes.

---

## 🚀 Features

- Interactive analytics dashboard
- Light and Dark mode support
- Year-based data switching (2024 / 2025)
- Summary cards for learner statistics
- Course progress visualization
- Pass percentage analysis
- Learners grade distribution (A–E)
- District ranking visualization
- Hover tooltips and animations
- Data-driven UI using JSON files

---

## 🛠️ Tech Stack

- React
- TypeScript
- Recharts
- CSS
- Vite

---

## 📂 Project Structure

learning-analytics-dashboard/
│
├── src/
│ ├── components/
│ │ ├── SummaryCards.tsx
│ │ ├── CourseProgressChart.tsx
│ │ ├── PassPercentageChart.tsx
│ │ ├── GradePieChart.tsx
│ │ ├── DistrictRanking.tsx
│ │ └── TopBar.tsx
│ │
│ ├── data/
│ │ ├── dashboard_2024.json
│ │ └── dashboard_2025.json
│ │
│ ├── App.tsx
│ ├── main.tsx
│ └── styles.css
│
├── screenshots/
├── public/
├── package.json
└── README.md

yaml
Copy code

---

## 📦 Build Instructions

### Prerequisites

- Node.js (version 16 or above)
- npm (comes with Node.js)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
Step 2: Navigate to the Project Directory
bash
Copy code
cd learning-analytics-dashboard
Step 3: Install Dependencies
bash
Copy code
npm install
Step 4: Build the Project (Optional)
bash
Copy code
npm run build
This command generates a production-ready build.

▶️ Run Instructions (Development Mode)
bash
Copy code
npm run dev
Open your browser and navigate to:

arduino
Copy code
http://localhost:5173
🔍 Verification Steps
Follow the steps below to verify the application after running it:

Dashboard Load

The dashboard loads without errors.

Summary cards and charts are visible.

Year Selection

Select 01 Jan 2024 – 31 Dec 2024 → dashboard displays 2024 data.

Select 01 Jan 2025 – 31 Dec 2025 → dashboard updates to 2025 data.

Charts and Visualizations

Course progress chart renders correctly.

Pass percentage chart renders correctly.

Pie charts display percentage labels.

Hovering on charts displays tooltips.

District Ranking

District ranking section is visible.

Ranking data updates based on the selected year.

Theme Toggle

Switch between Light and Dark mode.

UI updates correctly without layout issues.

Responsiveness

Dashboard layout remains usable across different screen sizes.