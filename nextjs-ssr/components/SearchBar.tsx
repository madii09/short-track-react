'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useTheme } from '../context/ThemeContext';
import { Link } from '@/i18n/navigation';

type Props = {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
};

export default function SearchBar({
  searchTerm,
  onSearchTermChange,
  onSearch,
}: Props) {
  const { theme } = useTheme();
  const t = useTranslations('searchBar');

  useEffect(() => {
    const saved = localStorage.getItem('searchTerm');
    if (saved) {
      onSearchTermChange(saved);
    }
  }, [onSearchTermChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchTermChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleSearch = () => {
    localStorage.setItem('searchTerm', searchTerm);
    onSearch();
  };

  return (
    <div className='flex gap-2 items-center justify-center w-full relative'>
      <Link
        href='/about'
        className={`font-medium transition mr-9 ${
          theme === 'dark'
            ? 'text-cyan-400 hover:text-cyan-200'
            : 'text-cyan-600 hover:text-cyan-400'
        }`}
      >
        {t('about')}
      </Link>

      <input
        type='text'
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={t('placeholder')}
        className={`
          w-64 sm:w-80 px-4 py-2 rounded-lg focus:outline-none
          ${
            theme === 'dark'
              ? 'bg-gray-700 text-gray-100 placeholder-gray-400 focus:ring focus:ring-gray-300'
              : 'bg-gray-100 text-gray-900 placeholder-gray-500 border border-gray-200 focus:border-gray-300 focus:ring focus:ring-gray-300'
          }
        `}
      />

      <button
        onClick={handleSearch}
        className='bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg shadow hover:shadow-md transition-all duration-300 cursor-pointer'
      >
        {t('searchButton')}
      </button>
    </div>
  );
}
