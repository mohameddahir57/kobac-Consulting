import { useEffect, useState } from 'react';
import { BriefcaseBusiness, Check, TrendingUp, Users } from 'lucide-react';
import Button from '../components/ui/Button';
import SectionTitle from '../components/ui/SectionTitle';
import ServiceCard from '../components/ui/ServiceCard';
import StatCard from '../components/ui/StatCard';
import { homeTranslations } from '../data/content';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Home.css';

const helpIcons = [Users, TrendingUp, BriefcaseBusiness, Check, Users];

export default function Home() {
  const { language } = useLanguage();
  const copy = homeTranslations[language];
  const [typedText, setTypedText] = useState('');
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    document.title = 'KOBAC Consulting | Home';
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement('meta'); description.name = 'description'; document.head.appendChild(description); }
    description.content = 'Practical business and financial consulting for individuals and organizations in Somalia.';
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .15 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setTypedText('');
    setTypingComplete(false);
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedText(copy.heroAnimated.slice(0, index));
      if (index >= copy.heroAnimated.length) {
        window.clearInterval(timer);
        setTypingComplete(true);
      }
    }, 55);
    return () => window.clearInterval(timer);
  }, [language, copy.heroAnimated]);

  const highlightedTypedText = () => {
    const highlightedRanges = copy.heroHighlights.map(word => {
      const start = copy.heroAnimated.indexOf(word);
      return start >= 0 ? { start, end: start + word.length } : null;
    }).filter(Boolean);

    return Array.from(typedText).map((character, index) => {
      const highlighted = highlightedRanges.some(range => index >= range.start && index < range.end);
      return highlighted ? <span className="hero-accent" key={index}>{character}</span> : character;
    });
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="hero-kicker">{copy.kicker}</p>
            <h1 className="hero-animated-text">{highlightedTypedText()} {!typingComplete && <span className="type-caret" aria-hidden="true" />}</h1>
            <p className="hero-subheadline">{copy.subheadline}</p>
            <p className="hero-subtitle">{copy.subtitle}</p>
            <div className="hero-actions">
              <Button to="/contact">{copy.contact}</Button>
              <Button to="/services" variant="outline">{copy.services}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-inner reveal">
          <p className="eyebrow">{copy.whoWeAre}</p>
          <p className="intro-text">{copy.intro}</p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <SectionTitle eyebrow={copy.whoHelpEyebrow} title={copy.whoHelpTitle} centered />
          <div className="audience-grid">
            {copy.whoHelp.map((item, index) => {
              const Icon = helpIcons[index];
              return (
                <article className="audience-card reveal" key={item}>
                  <Icon size={22} aria-hidden="true" />
                  <p>{item}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle eyebrow={copy.servicesEyebrow} title={copy.servicesTitle} description={copy.servicesDescription} />
          <div className="services-grid">
            {copy.servicesList.map(service => <ServiceCard key={service.name} {...service} />)}
          </div>
        </div>
      </section>

      <section className="results-strip">
        <div className="container">
          <SectionTitle eyebrow={copy.resultsEyebrow} title={copy.resultsTitle} />
          <div className="stats-grid">
            {copy.resultsList.map(stat => <StatCard key={stat.label} {...stat} />)}
          </div>
        </div>
      </section>
    </>
  );
}
