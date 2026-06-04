export default function MatchScoreCard({ score }) {
  const cls = score >= 80 ? "match-high" : score >= 60 ? "match-mid" : "match-low";
  return <span className={`match-score ${cls}`}>● {score}% Match</span>;
}
