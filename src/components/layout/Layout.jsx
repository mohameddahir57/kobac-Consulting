import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { siteConfig } from '../../data/siteConfig';
import '../../styles/Layout.css';

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
      <a className="floating-whatsapp" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat with KOBAC on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.04 3A12.9 12.9 0 0 0 5.1 22.53L3.2 29.3l6.93-1.82A12.99 12.99 0 1 0 16.04 3Zm0 23.8c-2.04 0-4.03-.55-5.77-1.59l-.41-.24-4.11 1.08 1.1-4-.27-.42a10.72 10.72 0 1 1 9.46 5.17Zm5.88-8.03c-.32-.16-1.9-.94-2.19-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.08 1.3 3.29c.16.21 2.25 3.43 5.45 4.81.76.33 1.36.52 1.82.67.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </>
  );
}
