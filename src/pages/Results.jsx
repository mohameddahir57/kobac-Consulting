import { useEffect } from 'react';
import { Quote } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import StatCard from '../components/ui/StatCard';
import { resultsTranslations } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Results.css';

export default function Results() {
  const { language } = useLanguage();
  const copy = resultsTranslations[language];

  useEffect(() => {
    document.title = `${copy.pageTitle} | KOBAC Consulting`;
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
      <section className="results-hero">
        <div className="container results-hero-inner">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>

      <section className="section results-stats">
        <div className="container">
          <div className="results-stats-grid">
            {copy.stats.map(stat => <StatCard key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container impact-grid">
          <article className="impact-card">
            <p className="eyebrow">{copy.individualsEyebrow}</p>
            <h2>{copy.individualsTitle}</h2>
            <p>{copy.individualsText}</p>
          </article>
          <article className="impact-card">
            <p className="eyebrow">{copy.businessesEyebrow}</p>
            <h2>{copy.businessesTitle}</h2>
            <p>{copy.businessesText}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={copy.testimonialsEyebrow} title={copy.testimonialsTitle} />
          <div className="testimonials-grid">
            {copy.testimonials.map(testimonial => (
              <article className="testimonial-card" key={testimonial.person}>
                <Quote size={26} aria-hidden="true" />
                <blockquote>{testimonial.quote}</blockquote>
                <p>{testimonial.person}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
