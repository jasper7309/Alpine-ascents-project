import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function TypesSection() {
  const { data, loading, error } = usePublicJson("types.json");
  if (loading) return <section id="types" className="guide-section"><div className="container"><SectionLoading label="Loading climbing styles" /></div></section>;
  if (error || !data) return <section id="types" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="types" className="guide-section section-wash" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-4">
          {data.types.map((type) => (
            <div className="col-12 col-sm-6 col-xl-3" key={type.name}>
              <article className="style-card h-100">
                <div className="style-card__image-wrap">
                  <img className="style-card__image" src={type.image} alt={type.imageAlt} loading="lazy" />
                  <span className="style-card__tag">{type.tag}</span>
                </div>
                <div className="style-card__body">
                  <p className="style-card__level">{type.level}</p>
                  <h3>{type.name}</h3>
                  <p>{type.description}</p>
                  <p className="style-card__kit"><span>STARTING KIT</span>{type.kit}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}