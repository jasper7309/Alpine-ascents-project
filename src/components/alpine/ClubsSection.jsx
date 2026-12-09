import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function ClubsSection() {
  const { data, loading, error } = usePublicJson("clubs.json");
  if (loading) return <section id="clubs" className="guide-section"><div className="container"><SectionLoading label="Loading club directory" /></div></section>;
  if (error || !data) return <section id="clubs" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="clubs" className="guide-section section-wash" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="club-list">
          {data.clubs.map((club) => (
            <article className="club-row" key={club.name}>
              <div className="club-row__main"><p className="club-row__region">{club.region}</p><h3>{club.name}</h3><p>{club.focus}</p></div>
              <div className="club-row__aside"><p>{club.note}</p>{club.url ? <a href={club.url} target="_blank" rel="noreferrer">Visit club <span aria-hidden="true">↗</span></a> : <span className="club-row__local">Start close to home</span>}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}