import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function ShelteringSection() {
  const { data, loading, error } = usePublicJson("sheltering.json");
  if (loading) return <section id="sheltering" className="guide-section"><div className="container"><SectionLoading label="Loading shelter notes" /></div></section>;
  if (error || !data) return <section id="sheltering" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="sheltering" className="guide-section section-wash" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-5">
          <div className="col-lg-7">
            <div className="shelter-list">
              {data.shelters.map((shelter, index) => (
                <article className="shelter-row" key={shelter.type}>
                  <span className="shelter-row__number">0{index + 1}</span>
                  <div><p className="shelter-row__best">{shelter.bestFor}</p><h3>{shelter.type}</h3><p>{shelter.text}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="col-lg-5">
            <aside className="check-panel">
              <p className="eyebrow">A quick reset</p>
              <h3>{data.checklistTitle}</h3>
              <ul className="check-list">
                {data.checklist.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}