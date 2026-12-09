import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function StoriesSection() {
  const { data, loading, error } = usePublicJson("stories.json");
  if (loading) return <section id="stories" className="guide-section"><div className="container"><SectionLoading label="Loading field stories" /></div></section>;
  if (error || !data) return <section id="stories" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="stories" className="guide-section section-stories" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="row g-4">
          {data.stories.map((story, index) => (
            <div className="col-12 col-lg-4" key={story.title}>
              <article className="story-card h-100">
                <p className="story-card__number">FIELD VIGNETTE / 0{index + 1}</p>
                <p className="story-card__place">{story.place}</p>
                <h3>{story.title}</h3>
                <p>{story.story}</p>
                <p className="story-card__lesson"><span>THE TAKEAWAY</span>{story.lesson}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}