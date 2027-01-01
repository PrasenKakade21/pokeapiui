import { useEffect, useState } from 'react';
import { LANGUAGES, LanguageContext } from './language';

const KEY = 'pokedex-language';

const saved = () => {
  try {
    const value = localStorage.getItem(KEY);
    return LANGUAGES.some((l) => l.value === value) ? value : 'en';
  } catch {
    return 'en';
  }
};

const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(saved);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // Private browsing can refuse storage; the choice then lasts for this visit only.
    }
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
};

export default LanguageProvider;
