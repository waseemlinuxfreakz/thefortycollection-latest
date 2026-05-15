const steps = [
  {
    no: "01",
    title: "Design & Engineering",
    copy: "Every build starts with a plan. We engineer, model, and spec every detail.",
    image: "/images/brass-shield.png"
  },
  {
    no: "02",
    title: "Fabrication",
    copy: "In-house fabrication at Rolling 40. Precision built. TIG welded. Stronger.",
    image: "/images/photo-03-tan-hero.png"
  },
  {
    no: "03",
    title: "Build & Assembly",
    copy: "Drivetrain, suspension, wiring, interior—assembled with obsession to detail.",
    image: "/images/hero-tan-rustic.png"
  },
  {
    no: "04",
    title: "Test & Delivery",
    copy: "Every FJ40 is tested, tuned, and driven. Then it’s yours.",
    image: "/images/hero-blue-final.png"
  }
];

export default function Process() {
  return (
    <section className="process-section" id="process">
      <div className="section-head light-head">
        <div>
          <p className="eyebrow">03 / How It’s Made</p>
          <h2>From Steel to Delivery.</h2>
        </div>
        <a href="#process" className="section-link dark-link">View Full Process <span>→</span></a>
      </div>

      <div className="process-grid">
        {steps.map((step) => (
          <article className="process-step" key={step.no}>
            <div className="step-number">{step.no}</div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <img src={step.image} alt={step.title} />
          </article>
        ))}
      </div>
    </section>
  );
}
