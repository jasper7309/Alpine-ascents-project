import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function TechniquesSection() {
  const { data, loading, error } = usePublicJson("techniques.json");
  if (loading) return <section id="techniques" className="guide-section"><div className="container"><SectionLoading label="Loading climbing skills" /></div></section>;
  if (error || !data) return <section id="techniques" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="techniques" className="guide-section section-techniques" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-5 align-items-start">
          <div className="col-lg-7">
            <div className="technique-list">
              {data.steps.map((step) => (
                <article className="technique-step" key={step.number}>
                  <span className="technique-step__number">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="col-lg-5">
            <aside className="field-tip">
              <p className="eyebrow">A small habit, a big difference</p>
              <h3>{data.fieldTip.label}</h3>
              <p>{data.fieldTip.text}</p>
              <span className="field-tip__mark" aria-hidden="true">✓</span>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}