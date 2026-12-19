import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Results from './pages/Results';
import Contact from './pages/Contact';

const pageMeta = {
  '/': ['KOBAC Consulting | Home', 'Practical business and financial consulting for individuals and organizations in Somalia.'],
  '/about': ['About KOBAC Consulting', 'Learn about KOBAC Consulting, its founder, vision and commitments.'],
  '/services': ['Consulting Services | KOBAC', 'Business and financial consulting services from KOBAC Consulting.'],
  '/results': ['Results | KOBAC Consulting', 'KOBAC Consulting client support and operating results.'],
  '/contact': ['Contact KOBAC Consulting', 'Contact KOBAC Consulting in Bellville, Cape Town, South Africa.'],
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMeta[pathname] || pageMeta['/'];
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
  }, [pathname]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/results" element={<Results />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
