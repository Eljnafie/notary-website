
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Translations, Language } from '../types';
import { RESOURCES } from '../constants';

interface I18nContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  dir: 'rtl' | 'ltr';
}

const I18nContext = createContext<I18nContextProps | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('fr'); // Default to French as it's common for Morocco business

  // Determine direction based on language
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const t = RESOURCES[language];

  useEffect(() => {
    // Update HTML dir attribute for proper RTL support (scrollbars, text align)
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    
    // Switch font based on language
    if (language === 'ar') {
        document.body.classList.add('font-sans'); // Uses Cairo from config
        document.body.classList.remove('font-serif');
    } else {
        document.body.classList.add('font-sans'); // Uses Lato
    }
  }, [language, dir]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    // Persist preference (optional, but good UX)
    localStorage.setItem('notary-lang', lang);
  };

  useEffect(() => {
    const saved = localStorage.getItem('notary-lang') as Language;
    if (saved && RESOURCES[saved]) {
      setLanguageState(saved);
    }
  }, []);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
