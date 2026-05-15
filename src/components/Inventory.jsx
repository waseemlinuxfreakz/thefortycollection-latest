const vehicles = [
  {
    no: "001",
    code: "FJ40 / 001",
    title: "The Sky Blue",
    image: "/images/photo-02-blue-hero.png",
    specs: [
      ["1973 FJ40", "Body"],
      ["Rolling 40 Coilover", "Chassis"],
      ["Diamond-Stitch Tan", "Interior"]
    ]
  },
  {
    no: "002",
    code: "FJ40 / 002",
    title: "The Desert Tan",
    image: "/images/hero-tan-rustic.png",
    specs: [
      ["1974 FJ40", "Body"],
      ["Rolling 40 Coilover", "Chassis"],
      ["Saddle Leather", "Interior"]
    ]
  }
];

export default function Inventory() {
  return (
    <section className="inventory-section" id="inventory">
      <div className="section-head">
        <div>
          <p className="eyebrow">01 / Available Now</p>
          <h2>The Current Pair.</h2>
        </div>
        <a href="#inventory" className="section-link">View All Inventory <span>→</span></a>
      </div>

      <div className="inventory-grid">
        {vehicles.map((vehicle) => (
          <article className="vehicle-card" key={vehicle.no}>
            <img src={vehicle.image} alt={vehicle.title} />
            <div className="vehicle-shade" />
            <div className="vehicle-watermark">{vehicle.no}</div>
            <div className="vehicle-status"><span />Available</div>

            <div className="vehicle-content">
              <p>{vehicle.code}</p>
              <h3>{vehicle.title}</h3>

              <div className="vehicle-specs">
                {vehicle.specs.map(([value, label]) => (
                  <div key={value}>
                    <strong>{value}</strong>
                    <small>{label}</small>
                  </div>
                ))}
                <a href="#">View Build <span>→</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
