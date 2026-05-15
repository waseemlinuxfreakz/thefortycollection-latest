export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="logo-shield">40</div>
        <div className="brand-copy">
          <div className="brand-name">THE FORTY</div>
          <div className="brand-sub">COLLECTION</div>
        </div>
      </div>

      <nav className="main-nav">
        <a href="#inventory">Inventory</a>
        <a href="#process">Process</a>
        <a href="#commission">Commission</a>
        <a href="#about">About</a>
        <a href="#journal">Journal</a>
      </nav>

      <a href="#commission" className="header-cta">Commission a Build</a>
    </header>
  );
}
