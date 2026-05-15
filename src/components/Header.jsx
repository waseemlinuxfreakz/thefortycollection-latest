export default function Header() {
  return (
    <header className="site-header">
      <a href="#" className="brand">
        <img src="/images/brass-shield-polished.png" alt="40 logo" className="brand-logo" />
        <div>
          <div className="brand-title">THE FORTY</div>
          <div className="brand-sub">COLLECTION</div>
        </div>
      </a>

      <nav className="main-nav">
        <a href="#inventory">Inventory</a>
        <a href="#process">Process</a>
        <a href="#commission">Commission</a>
        <a href="#about">About</a>
        <a href="#journal">Journal</a>
      </nav>

      <a href="#commission" className="nav-cta">Commission a Build</a>
    </header>
  );
}
