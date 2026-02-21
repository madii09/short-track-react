'use client';

import { useTheme } from './context/ThemeContext';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
}

export const Header = ({
  searchTerm,
  onSearchTermChange,
  onSearch,
}: HeaderProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className={`
        fixed top-0 left-0 w-full backdrop-blur p-4 z-10 shadow-lg
        ${theme === 'dark' ? 'bg-gray-900/90' : 'bg-white/90'}
      `}
    >
      <div className='flex items-center gap-4'>
        <SearchBar
          searchTerm={searchTerm}
          onSearchTermChange={onSearchTermChange}
          onSearch={onSearch}
        />

        <button
          onClick={toggleTheme}
          className={`
            px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer
            ${
              theme === 'dark'
                ? 'bg-gray-800 text-gray-100 hover:bg-gray-600'
                : 'bg-gray-100 text-gray-900 hover:bg-gray-300'
            }
          `}
        >
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};
