export default function Chassis() {
  return (
    <section className="chassis-section">
      <div className="chassis-copy">
        <p className="eyebrow">02 / The Difference</p>
        <h2>
          The Chassis
          <br />
          Underneath
          <br />
          Is <span>Ours.</span>
        </h2>

        <p>
          Every other restomod shop sources the chassis. We build it. Rolling
          40, our own fabrication shop, engineers each chassis from raw steel,
          one at a time.
        </p>

        <p>
          Coilover front and rear. Custom crossmembers. Tested to load and
          torque specs that have nothing to do with a 1973 stamped frame.
        </p>

        <a href="#process" className="outline-gold">See The Process <span>→</span></a>
      </div>

      <div className="chassis-visual">
        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1800&auto=format&fit=crop"
          alt="Automotive chassis"
        />
        <div className="blueprint-grid" />
        <span className="blueprint-note note-one">TIG Welded<br />100% In-House</span>
        <span className="blueprint-note note-two">CAD Engineered<br />Strength Tested</span>
        <span className="blueprint-note note-three">Coilover<br />Front + Rear</span>
        <div className="round-stamp">
          Rolling
          <strong>40</strong>
          Fabrication
        </div>
      </div>
    </section>
  );
}
