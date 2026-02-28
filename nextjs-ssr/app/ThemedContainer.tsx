'use client';

import { ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';

interface ThemedContainerProps {
  children: ReactNode;
}

export default function ThemedContainer({ children }: ThemedContainerProps) {
  const { theme } = useTheme();

  return (
    <div
      className={`
        flex flex-col min-h-screen
        ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100'
            : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
        }
      `}
    >
      {children}
    </div>
  );
}
