import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function HistorySection({ data, loading, error }) {
  if (loading) return <section id="history" className="guide-section"><div className="container"><SectionLoading label="Loading mountain history" /></div></section>;
  if (error || !data) return <section id="history" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="history" className="guide-section section-history" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="history-timeline">
          {data.timeline.map((item) => (
            <article className="history-timeline__item" key={item.era}>
              <p className="history-timeline__era">{item.era}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}