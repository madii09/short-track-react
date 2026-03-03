'use client';

import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from '../redux/store';
import { ThemeProvider } from '../context/ThemeContext';
import ThemedContainer from './ThemedContainer';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <ThemedContainer>{children}</ThemedContainer>
      </ThemeProvider>
    </Provider>
  );
}
