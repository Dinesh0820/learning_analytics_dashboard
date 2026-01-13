import { useState } from "react";
import TopBar from "./components/TopBar";
import SummaryCards from "./components/SummaryCards";
import CourseProgressChart from "./components/CourseProgressChart";
import PassPercentageChart from "./components/PassPercentageChart";
import AssessmentDonutChart from "./components/AssessmentDonut";
import GradePieChart from "./components/GradePieChart";
import DistrictRanking from "./components/DistrictRanking";

/* =======================
   DATA FOR 2024
======================= */
const data2024 = {
  summary: {
    totalLearners: 23100,
    male: 13000,
    female: 10000,
    others: 100,
    activeLearners: 9312,
    engagedLearners: 785,
  },
  courseProgress: [
    { district: "Ariyulur", below: 20, average: 55, good: 25 },
    { district: "Chennai", below: 40, average: 35, good: 25 },
    { district: "Coimbatore", below: 30, average: 70, good: 20 },
    { district: "Dharmapuri", below: 10, average: 0, good: 90 },
    { district: "Dindigul", below: 40, average: 0, good: 60 },
    { district: "Erode", below: 15, average: 0, good: 85 },
    { district: "Karur", below: 20, average: 65, good: 15 },
  ],
  passPercentage: [
    { label: "Overall Learners", value: 23100 },
    { label: "Assessment Taken", value: 18563 },
    { label: "Passed", value: 13500 },
    { label: "Failed", value: 5063 },
  ],
  assessment: [
    { name: "Assessment Completed", value: 68 },
    { name: "Assessment Not Completed", value: 32 },
  ],
  grades: [
    { grade: "A", value: 48 },
    { grade: "B", value: 32 },
    { grade: "C", value: 35 },
    { grade: "D", value: 13 },
    { grade: "E", value: 12 },
  ],
  ranking: [
    { district: "Ariyulur", rank: 1 },
    { district: "Coimbatore", rank: 2 },
    { district: "Erode", rank: 3 },
    { district: "Kallakurichi", rank: 4 },
    { district: "Madurai", rank: 5 },
    { district: "Dharmapuri", rank: 6 },
    { district: "Dindigul", rank: 7 },
    { district: "Chennai", rank: 8 },
  ],
};

/* =======================
   DATA FOR 2025
======================= */
const data2025 = {
  summary: {
    totalLearners: 26000,
    male: 14000,
    female: 11800,
    others: 200,
    activeLearners: 11200,
    engagedLearners: 950,
  },
  courseProgress: [
    { district: "Ariyulur", below: 15, average: 60, good: 25 },
    { district: "Chennai", below: 35, average: 40, good: 25 },
    { district: "Coimbatore", below: 25, average: 65, good: 30 },
    { district: "Dharmapuri", below: 8, average: 0, good: 92 },
    { district: "Dindigul", below: 30, average: 0, good: 70 },
    { district: "Erode", below: 12, average: 0, good: 88 },
    { district: "Karur", below: 18, average: 70, good: 12 },
  ],
  passPercentage: [
    { label: "Overall Learners", value: 26000 },
    { label: "Assessment Taken", value: 21000 },
    { label: "Passed", value: 16200 },
    { label: "Failed", value: 4800 },
  ],
  assessment: [
    { name: "Assessment Completed", value: 72 },
    { name: "Assessment Not Completed", value: 28 },
  ],
  grades: [
    { grade: "A", value: 50 },
    { grade: "B", value: 34 },
    { grade: "C", value: 30 },
    { grade: "D", value: 10 },
    { grade: "E", value: 8 },
  ],
  ranking: [
    { district: "Coimbatore", rank: 1 },
    { district: "Ariyulur", rank: 2 },
    { district: "Erode", rank: 3 },
    { district: "Madurai", rank: 4 },
    { district: "Kallakurichi", rank: 5 },
    { district: "Dharmapuri", rank: 6 },
    { district: "Dindigul", rank: 7 },
    { district: "Chennai", rank: 8 },
  ],
};

function App() {
  const [year, setYear] = useState<2024 | 2025>(2024);

  const currentData = year === 2024 ? data2024 : data2025;

  return (
    <div className="dashboard">
      {/* 🔑 PASS YEAR STATE */}
      <TopBar year={year} setYear={setYear} />

      <SummaryCards summary={currentData.summary} />

      <div
        style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}
      >
        <CourseProgressChart data={currentData.courseProgress} />
        <PassPercentageChart data={currentData.passPercentage} />
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        <AssessmentDonutChart data={currentData.assessment} />
        <GradePieChart data={currentData.grades} />
      </div>

      <DistrictRanking data={currentData.ranking} />
    </div>
  );
}

export default App;
