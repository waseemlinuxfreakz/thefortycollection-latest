const details = [
  {
    title: "Hand-Stitched Interiors",
    image:
      "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=700&auto=format&fit=crop"
  },
  {
    title: "Coilover Suspension",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=700&auto=format&fit=crop"
  },
  {
    title: "Vintage Feel. Modern Control.",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=700&auto=format&fit=crop"
  },
  {
    title: "Factory Quality Paint",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=700&auto=format&fit=crop"
  },
  {
    title: "LS3 Power Reliability",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=700&auto=format&fit=crop"
  }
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
        {details.map((item) => (
          <article className="detail-card" key={item.title}>
            <img src={item.image} alt={item.title} />
            <div />
            <h3>{item.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
