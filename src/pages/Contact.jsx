import { useEffect, useState } from 'react';
import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactTranslations } from '../data/content';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Contact.css';

export default function Contact() {
  const { language } = useLanguage();
  const copy = contactTranslations[language];
  const [form, setForm] = useState({ name: '', clientType: 'individual', message: '' });
  const [status, setStatus] = useState('');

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

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus(copy.required);
      return;
    }
    setStatus(copy.success);
  };

  return (
    <>
      <section className="contact-hero">
        <div className="container contact-hero-inner">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <h2>{copy.detailsTitle}</h2>
            <div className="contact-detail"><Phone size={20} aria-hidden="true" /><div><span>{copy.phone}</span><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></div></div>
            <div className="contact-detail"><MessageCircle size={20} aria-hidden="true" /><div><span>{copy.whatsapp}</span><a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer">{siteConfig.phone}</a></div></div>
            <div className="contact-detail"><Mail size={20} aria-hidden="true" /><div><span>{copy.email}</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></div>
            <div className="contact-detail"><MapPin size={20} aria-hidden="true" /><div><span>{copy.address}</span><p>{siteConfig.address}</p></div></div>
            <div className="contact-detail contact-hours">
              <Clock3 size={20} aria-hidden="true" />
              <div>
                <span>{copy.hours}</span>
                <div className="hours-list">
                  {siteConfig.workingHours.map(({ day, daySo, hours }) => (
                    <div className="hours-row" key={day}>
                      <span>{language === 'so' ? daySo : day}</span>
                      <strong>{hours}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <a className="whatsapp-contact-button" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" />{copy.whatsappButton}</a>
            <div className="contact-map-block">
              <h3>{copy.mapTitle}</h3>
              <iframe
                className="contact-map"
                title={`${copy.mapTitle}: ${siteConfig.address}`}
                src={`https://www.google.com/maps?q=${siteConfig.mapCoordinates}&z=17&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>{copy.formTitle}</h2>
            <label>{copy.name}<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required /></label>
            <label>{copy.clientType}<select value={form.clientType} onChange={event => setForm({ ...form, clientType: event.target.value })}><option value="individual">{copy.individual}</option><option value="business">{copy.business}</option></select></label>
            <label>{copy.message}<textarea rows="6" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} required /></label>
            <button type="submit">{copy.submit}</button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
