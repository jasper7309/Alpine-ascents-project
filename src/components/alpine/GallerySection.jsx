import { usePublicJson } from "./usePublicJson";
import SectionIntro from "./SectionIntro";
import { SectionError, SectionLoading } from "./SectionStatus";

export default function GallerySection() {
  const { data, loading, error } = usePublicJson("gallery.json");
  if (loading) return <section id="gallery" className="guide-section"><div className="container"><SectionLoading label="Loading mountain gallery" /></div></section>;
  if (error || !data) return <section id="gallery" className="guide-section"><div className="container"><SectionError /></div></section>;

  return (
    <section id="gallery" className="guide-section section-gallery" data-nav-section>
      <div className="container">
        <SectionIntro eyebrow={data.eyebrow} title={data.title} lead={data.lead} />
        <div className="gallery-grid">
          {data.images.map((image, index) => (
            <figure className={`gallery-tile gallery-tile--${index + 1}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption><span>{image.caption}</span><span>{image.place}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}