import { Link } from 'react-router-dom';
import { layoutContent, navItems } from '../../data/content';
import { siteConfig } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import '../../styles/Footer.css';

const logoUrl = '/Footer%20logo.png';

export default function Footer() {
  const { language } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-brand">
            <img src={logoUrl} alt="KOBAC Consulting" />
          </Link>
          <p>{layoutContent.footerTagline[language]}</p>
        </div>
        <div>
          <h3>{language === 'en' ? 'Quick links' : 'Xiriiriye degdeg ah'}</h3>
          <nav aria-label="Footer navigation">{navItems.map(item => <Link key={item.to} to={item.to}>{item.label[language]}</Link>)}</nav>
        </div>
        <div>
          <h3>{language === 'en' ? 'Contact' : 'Xiriir'}</h3>
          <address>
            <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <span>{siteConfig.address}</span>
          </address>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{layoutContent.footerNote[language]}</p>
        <p>© 2027 KOBAC Consulting</p>
      </div>
    </footer>
  );
}
