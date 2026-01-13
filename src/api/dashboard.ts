export const fetchDashboardData = async (year: number) => {
  const res = await fetch(`/data/dashboard_${year}.json`);
  return res.json();
};
