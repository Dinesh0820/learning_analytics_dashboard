type District = {
  district: string;
  rank: number;
};

type Props = {
  data: District[];
};

export default function DistrictRanking({ data }: Props) {
  const getSuffix = (rank: number) => {
    if (rank === 1) return "st";
    if (rank === 2) return "nd";
    if (rank === 3) return "rd";
    return "th";
  };

  return (
    <div className="ranking-section">
      <h3 className="section-title">District Ranking</h3>

      <div className="ranking-container">
        {data.map((item) => (
          <div className="ranking-card" key={item.district}>
            <div className="rank-number">
              {item.rank}
              <span className="rank-suffix">{getSuffix(item.rank)}</span>
            </div>

            <div className="district-name">{item.district}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
