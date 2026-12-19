import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BarChart3, Check, Compass, Landmark, Rocket } from 'lucide-react';
import SectionTitle from '../components/ui/SectionTitle';
import { servicesTranslations } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Services.css';

const serviceIcons = [Landmark, BarChart3, Compass, Compass, Rocket];
const serviceAnchors = ['personal-finance', 'business-financial', 'business-development', 'business-strategy', 'startup-consulting'];

export default function Services() {
  const { language } = useLanguage();
  const copy = servicesTranslations[language];
  const { hash } = useLocation();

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

  useEffect(() => {
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash, language]);

  return (
    <>
      <section className="services-hero">
        <div className="container services-hero-inner">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container services-list">
          {copy.services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article className="service-detail" id={serviceAnchors[index]} key={service.title}>
                <div className="service-detail-heading">
                  <span className="service-number">0{index + 1}</span>
                  <div className="service-icon"><Icon size={26} aria-hidden="true" /></div>
                  <h2>{service.title}</h2>
                </div>
                <div className="service-detail-body">
                  <p>{service.description}</p>
                  <ul>
                    {service.bullets.map(bullet => <li key={bullet}><Check size={17} aria-hidden="true" />{bullet}</li>)}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <SectionTitle eyebrow={copy.methodEyebrow} title={copy.methodTitle} />
          <ol className="method-timeline">
            {copy.method.map((step, index) => (
              <li key={step.title}>
                <span className="method-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
