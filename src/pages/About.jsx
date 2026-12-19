import { useEffect } from 'react';
import { BadgeCheck, BriefcaseBusiness, CheckCircle2, Lightbulb, ShieldCheck, Sprout, TrendingUp, Users } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { aboutTranslations } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import '../styles/About.css';

const valueIcons = [ShieldCheck, BadgeCheck, BriefcaseBusiness, Lightbulb, TrendingUp, Sprout, Users];

export default function About() {
  const { language } = useLanguage();
  const copy = aboutTranslations[language];

  useEffect(() => {
    document.title = `${copy.pageTitle} | KOBAC`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = copy.metaDescription;
  }, [copy]);

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-inner">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.overview}</p>
        </div>
      </section>

      <section className="section">
        <div className="container founder-grid">
          <img className="founder-photo" src="/Abdiaziiz%20Mohamed%20Ahmed.png" alt={copy.founderName} />
          <div className="founder-copy">
            <p className="eyebrow">{copy.founderEyebrow}</p>
            <h2>{copy.founderName}</h2>
            <p className="founder-role">{copy.founderRole}</p>
            <p>{copy.founderBio}</p>
            <h3>{copy.philosophyTitle}</h3>
            <ul className="philosophy-list">
              {copy.philosophy.map(item => <li key={item}><CheckCircle2 size={18} aria-hidden="true" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <SectionTitle eyebrow={copy.visionMissionPurposeEyebrow} title={language === 'en' ? 'Vision, mission and purpose' : 'Himilada, ujeeddada iyo dhibta aan xallinno'} />
          <div className="direction-grid">
            {copy.cards.map((card, index) => (
              <article className="direction-card" key={card.title}>
                <span>0{index + 1}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={copy.valuesEyebrow} title={copy.valuesTitle} />
          <div className="values-grid">
            {copy.values.map((value, index) => {
              const Icon = valueIcons[index];
              return (
                <article className="value-card" key={value}>
                  <Icon size={24} aria-hidden="true" />
                  <h3>{value}</h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section commitment-section">
        <div className="container commitment-grid">
          <div>
            <p className="eyebrow">{copy.commitmentEyebrow}</p>
            <h2>{copy.commitmentTitle}</h2>
            <p>{copy.commitmentIntro}</p>
          </div>
          <ol className="commitment-list">
            {copy.commitmentItems.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
