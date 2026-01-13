import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type PassItem = {
  label: string;
  value: number;
};

type Props = {
  data: PassItem[];
};

export default function PassPercentageChart({ data }: Props) {
  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px",
        borderRadius: "12px",
        background: "var(--card, #ffffff)",
      }}
    >
      <h3 style={{ marginBottom: "16px" }}>Pass Percentage</h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data} layout="vertical">
          <XAxis type="number" />
          <YAxis type="category" dataKey="label" />
          <Tooltip />
          <Bar dataKey="value" fill="#60a5fa" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
