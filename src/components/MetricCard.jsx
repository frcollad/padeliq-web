function MetricCard({ title, value, variation }) {
  return (
    <article className="metric-card">
      <p>{title}</p>
      <strong>{value}</strong>
      <span>{variation}</span>
      <div className="mini-line"></div>
    </article>
  );
}

export default MetricCard;
