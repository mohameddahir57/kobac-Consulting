import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function ServiceCard({ name, line, anchor }) {
  const { language } = useLanguage();
  return (
    <Link className="service-card" to={`/services#${anchor}`}>
      <h3>{name}</h3>
      <p>{line}</p>
      <span className="card-link">{language === 'en' ? 'Learn more' : 'Wax badan akhri'} <ArrowRight size={16} aria-hidden="true" /></span>
    </Link>
  );
}
