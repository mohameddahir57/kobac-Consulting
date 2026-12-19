export default function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'section-heading section-heading-centered' : 'section-heading'}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
