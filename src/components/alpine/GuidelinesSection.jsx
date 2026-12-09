import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function GuidelinesSection() {
  const { data, loading, error } = usePublicJson("guidelines.json");
  if (loading) return <section id="guidelines" className="guide-section"><div className="container"><SectionLoading label="Loading trip guidelines" /></div></section>;
  if (error || !data) return <section id="guidelines" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="guidelines" className="guide-section section-guidelines" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} light />
        <div className="row g-5 align-items-start">
          <div className="col-lg-8">
            <div className="guideline-list">
              {data.guidelines.map((item) => (
                <article className="guideline-row" key={item.number}>
                  <span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="col-lg-4">
            <aside className="guideline-note"><p className="eyebrow">Keep learning</p><p>{data.closing}</p><a className="btn btn-accent" href="#home">Back to the beginning <span aria-hidden="true">↑</span></a></aside>
          </div>
        </div>
      </div>
    </section>
  );
}