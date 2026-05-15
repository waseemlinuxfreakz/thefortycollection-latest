export default function Footer() {
  const columns = [
    ["Navigation", "Inventory", "Process", "Commission", "About", "Journal"],
    ["Collection", "Available Now", "Previous Builds", "Build Gallery", "Specifications"],
    ["Company", "Our Story", "Rolling 40", "Press", "Contact"],
    ["Built In Florida", "East Fort Lauderdale", "(954) 900-4060", "hello@thefortycollection.com"]
  ];

  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="logo-shield small">40</div>
        <div>
          <div className="brand-name">THE FORTY</div>
          <div className="brand-sub">COLLECTION</div>
          <p>
            Vintage Toyota bodies. Modern engineering. Built one at a time.
            Built to last forever.
          </p>
        </div>
      </div>

      {columns.map((col) => (
        <div className="footer-col" key={col[0]}>
          <h4>{col[0]}</h4>
          {col.slice(1).map((item) => (
            <a href="#" key={item}>{item}</a>
          ))}
        </div>
      ))}
    </footer>
  );
}
