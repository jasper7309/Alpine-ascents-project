import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function HazardsSection() {
  const { data, loading, error } = usePublicJson("hazards.json");
  if (loading) return <section id="hazards" className="guide-section"><div className="container"><SectionLoading label="Loading safety notes" /></div></section>;
  if (error || !data) return <section id="hazards" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="hazards" className="guide-section section-hazards" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="hazard-grid">
          {data.hazards.map((hazard, index) => (
            <article className="hazard-item" key={hazard.name}>
              <span className="hazard-item__index">0{index + 1}</span>
              <div>
                <h3>{hazard.name}</h3>
                <p className="hazard-item__signal"><span>WATCH FOR</span>{hazard.signal}</p>
                <p>{hazard.response}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="safety-notice">{data.notice}</p>
      </div>
    </section>
  );
}