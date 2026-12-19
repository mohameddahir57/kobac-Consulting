import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '../../data/content';
import { useLanguage } from '../../context/LanguageContext';
import '../../styles/Header.css';

const logoUrl = '/KOBAC%20Consulting%20Growth%20Logo.png';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="KOBAC home" onClick={close}>
          <img src={logoUrl} alt="KOBAC Consulting" />
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-navigation" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navItems.map(item => <NavLink key={item.to} to={item.to} onClick={close} className={({ isActive }) => isActive ? 'active' : ''}>{item.label[language]}</NavLink>)}
          <div className="language-switch" aria-label="Language">
            <button type="button" className={language === 'en' ? 'active' : ''} onClick={() => changeLanguage('en')} aria-pressed={language === 'en'}>EN</button>
            <button type="button" className={language === 'so' ? 'active' : ''} onClick={() => changeLanguage('so')} aria-pressed={language === 'so'}>SO</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
