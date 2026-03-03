'use client';

import { ReactNode } from 'react';
import { useTheme } from './ThemeContext';

export default function ThemeWrapper({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  return (
    <div
      className={`
        flex flex-col min-h-screen
        ${
          theme === 'dark'
            ? 'bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100'
            : 'bg-linear-to-br from-gray-50 via-white to-gray-100 text-gray-900'
        }
      `}
    >
      {children}
    </div>
  );
}
