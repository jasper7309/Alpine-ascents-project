export default function SectionIntro({ eyebrow, title, lead, light = false }) {
  return (
    <div className={`section-intro${light ? " section-intro--light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-intro__lead">{lead}</p>
    </div>
  );
}