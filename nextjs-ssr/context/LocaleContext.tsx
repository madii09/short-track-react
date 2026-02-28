'use client';
import { createContext, useContext, ReactNode } from 'react';

interface LocaleContextType {
  locale: string;
  setLocale: (l: 'en' | 'ru') => void;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'en',
  setLocale: () => {},
});

export function LocaleProvider({
  children,
  initialLocale,
  setLocale,
}: {
  children: ReactNode;
  initialLocale: 'en' | 'ru';
  setLocale: (l: 'en' | 'ru') => void;
}) {
  return (
    <LocaleContext.Provider value={{ locale: initialLocale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);
