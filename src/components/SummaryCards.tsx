type SummaryProps = {
  summary: {
    totalLearners: number;
    male: number;
    female: number;
    others: number;
    activeLearners: number;
    engagedLearners: number;
  };
};

export default function SummaryCards({ summary }: SummaryProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gap: "16px",
        marginTop: "16px",
      }}
    >
      <Card label="Total Learners" value={summary.totalLearners} />
      <Card label="Male" value={summary.male} />
      <Card label="Female" value={summary.female} />
      <Card label="Others" value={summary.others} />
      <Card label="Active Learners" value={summary.activeLearners} />
      <Card label="Engaged Learners" value={summary.engagedLearners} />
    </div>
  );
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "12px",
        background: "var(--card, #ffffff)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      <p style={{ margin: 0, fontSize: "14px" }}>{label}</p>
      <h2 style={{ margin: "8px 0 0" }}>{value}</h2>
    </div>
  );
}
