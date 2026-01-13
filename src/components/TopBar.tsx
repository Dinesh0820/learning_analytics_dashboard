import { useTheme } from "../theme/ThemeProvider";

type TopBarProps = {
  year: 2024 | 2025;
  setYear: (year: 2024 | 2025) => void;
};

function TopBar({ year, setYear }: TopBarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <h2>Dashboard</h2>

      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <span>Monthly</span>
        <span>Quarterly</span>

        {/* ✅ YEAR DROPDOWN */}
        <select
          className="date-range"
          value={year}
          onChange={(e) => setYear(Number(e.target.value) as 2024 | 2025)}
        >
          <option value={2024}>📆 01 Jan 2024 - 31 Dec 2024</option>
          <option value={2025}>📆 01 Jan 2025 - 31 Dec 2025</option>
        </select>

        <select>
          <option>All District</option>
          <option>Ariyulur</option>
          <option>Chennai</option>
          <option>Coimbatore</option>
          <option>Madurai</option>
        </select>

        <button onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
    </div>
  );
}

export default TopBar;
