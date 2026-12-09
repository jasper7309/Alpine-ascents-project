import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function RecordsSection() {
  const { data, loading, error } = usePublicJson("records.json");
  if (loading) return <section id="records" className="guide-section"><div className="container"><SectionLoading label="Loading mountain facts" /></div></section>;
  if (error || !data) return <section id="records" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="records" className="guide-section section-records" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-3">
          {data.highlights.map((item) => (
            <div className="col-12 col-sm-6 col-xl-3" key={item.label}>
              <article className="record-item h-100">
                <p className="record-item__value">{item.value}</p>
                <h3>{item.label}</h3>
                <p>{item.context}</p>
              </article>
            </div>
          ))}
        </div>
        <p className="fine-print">{data.note}</p>
      </div>
    </section>
  );
}