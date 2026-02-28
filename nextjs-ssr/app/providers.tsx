'use client';
import { ReactNode, useState } from 'react';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import { NextIntlClientProvider } from 'next-intl';
import { ThemeProvider } from '../context/ThemeContext';
import { LocaleProvider } from '@/context/LocaleContext';
import en from '../messages/en.json';
import ru from '../messages/ru.json';
import ThemedContainer from './ThemedContainer';

export default function Providers({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<'en' | 'ru'>('en');

  const messages = locale === 'en' ? en : ru;

  return (
    <Provider store={store}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <ThemeProvider>
          <LocaleProvider initialLocale={locale} setLocale={setLocale}>
            <ThemedContainer>{children}</ThemedContainer>
          </LocaleProvider>
        </ThemeProvider>
      </NextIntlClientProvider>
    </Provider>
  );
}
