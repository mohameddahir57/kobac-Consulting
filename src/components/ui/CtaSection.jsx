import Button from './Button';
import { layoutContent } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';

export default function CtaSection({ title, description }) {
  const { language } = useLanguage();
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">{language === 'en' ? 'Contact us' : 'Nala soo xiriir'}</p>
          <h2>{title || layoutContent.ctaTitle[language]}</h2>
          <p>{description || layoutContent.ctaDescription[language]}</p>
        </div>
        <Button to="/contact" variant="primary">{language === 'en' ? 'Contact us' : 'Nala soo xiriir'}</Button>
      </div>
    </section>
  );
}
