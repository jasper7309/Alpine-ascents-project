import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function NewsSection() {
  const { data, loading, error } = usePublicJson("news.json");
  if (loading) return <section id="news" className="guide-section"><div className="container"><SectionLoading label="Loading field dispatches" /></div></section>;
  if (error || !data) return <section id="news" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="news" className="guide-section section-wash" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-4">
          {data.dispatches.map((item, index) => (
            <div className="col-12 col-lg-4" key={item.title}>
              <article className="dispatch-item h-100">
                <div className="dispatch-item__top"><span>{item.category}</span><span>0{index + 1}</span></div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </article>
            </div>
          ))}
        </div>
        <p className="fine-print">{data.sourceNote}</p>
      </div>
    </section>
  );
}