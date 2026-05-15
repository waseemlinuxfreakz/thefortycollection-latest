const details = [
  ["Hand-Stitched Interiors", "/images/hero-tan-rustic.png"],
  ["Coilover Suspension", "/images/photo-03-tan-hero.png"],
  ["Vintage Feel. Modern Control.", "/images/hero-blue-final.png"],
  ["Factory Quality Paint", "/images/photo-02-blue-hero.png"],
  ["LS3 Power Reliability", "/images/hero-blue-wide.png"]
];

export default function Details() {
  return (
    <section className="details-section">
      <div className="section-head">
        <div>
          <p className="eyebrow">04 / Built Without Compromise</p>
          <h2>The Details Matter.</h2>
        </div>
        <p className="detail-tag">Built By Hand. Driven For Life.</p>
      </div>

      <div className="details-grid">
        {details.map(([title, image]) => (
          <article className="detail-card" key={title}>
            <img src={image} alt={title} />
            <div />
            <h3>{title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
