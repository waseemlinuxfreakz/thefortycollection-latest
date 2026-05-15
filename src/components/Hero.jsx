export default function Hero() {
  const specs = [
    ["Chassis", "Rolling 40 Coilover"],
    ["Engine", "6.2L LS3 V8"],
    ["Transmission", "6-Speed Automatic"],
    ["Power", "430 HP"]
  ];

  return (
    <section className="hero">
      <img src="/images/hero-blue-wide.png" alt="Blue FJ40" className="hero-image" />
      <div className="hero-overlay" />

      <div className="hero-inner">
        <div className="hero-copy-block">
          <p className="eyebrow">Vintage Soul. Modern Engineering.</p>

          <h1>
            The FJ40.
            <br />
            Reimagined
            <br />
            Without
            <br />
            <span>Compromise.</span>
          </h1>

          <div className="gold-line" />

          <p className="hero-text">
            We re-engineer the Toyota Land Cruiser FJ40 from the ground up on a chassis we build ourselves at Rolling 40.
            Six builds a year. Built in East Fort Lauderdale.
          </p>

          <div className="hero-actions">
            <a href="#inventory" className="btn btn-gold">View Inventory <span>→</span></a>
            <a href="#process" className="btn btn-outline">The Process</a>
          </div>
        </div>

        <aside className="spec-card">
          <div className="spec-head">
            <strong>02</strong>
            <span>Currently<br />Available</span>
          </div>

          <p className="spec-title">Build Specs</p>

          {specs.map(([label, value]) => (
            <div className="spec-row" key={label}>
              <div className="spec-icon">◎</div>
              <div>
                <small>{label}</small>
                <p>{value}</p>
              </div>
            </div>
          ))}

          <p className="built-note">Built to drive. Built to last.</p>
        </aside>
      </div>
    </section>
  );
}
