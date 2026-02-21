'use client';

import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/app/redux/store';
import { ThemeProvider } from '@/components/context/ThemeContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>{children}</ThemeProvider>
    </Provider>
  );
}
