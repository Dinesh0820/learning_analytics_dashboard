import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

type DonutItem = {
  name: string;
  value: number;
};

type Props = {
  data: DonutItem[];
};

const COLORS = ["#60a5fa", "#fdba74"];

export default function AssessmentDonutChart({ data }: Props) {
  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px",
        borderRadius: "12px",
        background: "var(--card, #ffffff)",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Average Assessment Score</h3>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={4}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ textAlign: "center", marginTop: "8px", fontSize: "14px" }}>
        All Districts
      </div>
    </div>
  );
}
