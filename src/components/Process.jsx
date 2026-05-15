const steps = [
  {
    no: "01",
    title: "Design & Engineering",
    copy: "Every build starts with a plan. We engineer, model, and spec every detail.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=700&auto=format&fit=crop"
  },
  {
    no: "02",
    title: "Fabrication",
    copy: "In-house fabrication at Rolling 40. Precision built. TIG welded. Stronger.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=700&auto=format&fit=crop"
  },
  {
    no: "03",
    title: "Build & Assembly",
    copy: "Drivetrain, suspension, wiring, interior—assembled with obsession to detail.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=700&auto=format&fit=crop"
  },
  {
    no: "04",
    title: "Test & Delivery",
    copy: "Every FJ40 is tested, tuned, and driven. Then it’s yours.",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=700&auto=format&fit=crop"
  }
];

export default function Process() {
  return (
    <section className="process-section" id="process">
      <div className="section-head process-head">
        <div>
          <p className="eyebrow">03 / How It’s Made</p>
          <h2>From Steel to Delivery.</h2>
        </div>
        <a href="#process" className="text-link dark-link">View Full Process <span>→</span></a>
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
