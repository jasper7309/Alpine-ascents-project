export default function HeroSection({ hero }) {
  return (
    <section className="hero-section" id="home" data-nav-section>
      {hero ? (
        <>
          <img className="hero-section__image" src={hero.image} alt={hero.imageAlt} fetchPriority="high" />
          <div className="hero-section__shade" aria-hidden="true" />
          <div className="container hero-section__content">
            <p className="eyebrow eyebrow--light">{hero.eyebrow}</p>
            <h1>{hero.title}</h1>
            <p className="hero-section__lead">{hero.lead}</p>
            <a className="btn btn-accent hero-section__cta" href="#types">
              {hero.cta}<span aria-hidden="true"> ↘</span>
            </a>
            <p className="hero-section__location">{hero.location}</p>
          </div>
          <a className="hero-section__scroll" href="#history" aria-label="Scroll to the history section">
            <span aria-hidden="true">↓</span>
          </a>
        </>
      ) : (
        <div className="container hero-section__loading" role="status" aria-live="polite">
          <span className="status-mark" aria-hidden="true" />
          <span>Opening the field guide…</span>
        </div>
      )}
    </section>
  );
}