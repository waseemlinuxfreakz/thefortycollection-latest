const inventory = [
  {
    no: "001",
    code: "FJ40 / 001",
    title: "The Sky Blue",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1800&auto=format&fit=crop",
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
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1800&auto=format&fit=crop",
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
        <a href="#inventory" className="text-link">View All Inventory <span>→</span></a>
      </div>

      <div className="inventory-grid">
        {inventory.map((car) => (
          <article className="vehicle-card" key={car.no}>
            <img src={car.image} alt={car.title} />
            <div className="vehicle-overlay" />
            <div className="vehicle-number">{car.no}</div>
            <div className="vehicle-status"><span /> Available</div>

            <div className="vehicle-info">
              <p>{car.code}</p>
              <h3>{car.title}</h3>

              <div className="vehicle-specs">
                {car.specs.map(([value, label]) => (
                  <div key={value}>
                    <strong>{value}</strong>
                    <small>{label}</small>
                  </div>
                ))}
                <a href="#build">View Build <span>→</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
