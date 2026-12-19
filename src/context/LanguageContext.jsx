import { createContext, useContext, useMemo, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('kobac-language');
    return saved === 'so' ? 'so' : 'en';
  });

  const changeLanguage = (nextLanguage) => {
    const normalized = nextLanguage === 'so' ? 'so' : 'en';
    setLanguage(normalized);
    localStorage.setItem('kobac-language', normalized);
  };

  const value = useMemo(() => ({ language, changeLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
