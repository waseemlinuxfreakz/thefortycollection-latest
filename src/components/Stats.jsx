export default function Stats() {
  const stats = [
    ["▣", "Builds Per Year", "06", "Limited Availability"],
    ["⚒", "Fabricated In-House", "100%", "Rolling 40 Chassis"],
    ["◷", "Build Time", "6-9", "Months"],
    ["⌖", "Built In", "Florida", "East Fort Lauderdale"]
  ];

  return (
    <section className="stats-bar">
      {stats.map(([icon, label, value, sub]) => (
        <div className="stat-item" key={label}>
          <div className="stat-icon">{icon}</div>
          <small>{label}</small>
          <h3>{value}</h3>
          <p>{sub}</p>
        </div>
      ))}
    </section>
  );
}
