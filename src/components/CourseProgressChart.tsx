import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type CourseProgressItem = {
  district: string;
  below: number;
  average: number;
  good: number;
};

type Props = {
  data: CourseProgressItem[];
};

export default function CourseProgressChart({ data }: Props) {
  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px",
        borderRadius: "12px",
        background: "var(--card, #ffffff)",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Course Progress Rate</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="district" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="below" fill="#f87171" />
          <Bar dataKey="average" fill="#34d399" />
          <Bar dataKey="good" fill="#60a5fa" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
