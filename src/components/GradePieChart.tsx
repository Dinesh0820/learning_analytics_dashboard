import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type GradeItem = {
  grade: string;
  value: number;
};

const COLORS = ["#5DA9FF", "#00C49F", "#FFB347", "#FF6B6B", "#E5E7EB"];

export default function GradePieChart({ data }: { data: GradeItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  const total = data.reduce((sum, item) => sum + item.value, 0);

  // ✅ FIXED label function (accepts ANY props safely)
  const renderLabel = (props: any) => {
    const percent = ((props.value / total) * 100).toFixed(0);
    return `${percent}%`;
  };

  return (
    <div className="card">
      <h3>Learners Details Breakdown</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="grade"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={2}
            label={renderLabel} // ✅ no TS error
            labelLine={false}
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(-1)}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          {/* ✅ FIXED Tooltip */}
          <Tooltip formatter={(value: any, name: any) => [value, name]} />

          <Legend
            layout="vertical"
            align="right"
            verticalAlign="middle"
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
