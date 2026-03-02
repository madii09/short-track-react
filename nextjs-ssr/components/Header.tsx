'use client';

import SearchBar from './SearchBar';
import { useTheme } from '../context/ThemeContext';
import { useRouter } from '@/i18n/navigation';
import { usePathname } from '@/i18n/navigation';

interface HeaderProps {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
}

export default function Header({
  searchTerm,
  onSearchTermChange,
  onSearch,
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  const router = useRouter();
  const pathname = usePathname();

  const segments = pathname?.split('/');
  const currentLocale = (
    segments && ['en', 'ru'].includes(segments[1]) ? segments[1] : 'en'
  ) as 'en' | 'ru';

  const handleLocaleChange = (newLocale: 'en' | 'ru') => {
    if (!pathname) return;

    const segments = pathname.split('/');
    const pathWithoutLocale = '/' + segments.slice(2).join('/');
    router.replace(pathWithoutLocale || '/', { locale: newLocale });
  };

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

        <select
          value={currentLocale}
          onChange={(e) => handleLocaleChange(e.target.value as 'en' | 'ru')}
          className='ml-4 px-2 py-1 rounded border border-gray-300 bg-white dark:bg-gray-700 dark:text-gray-100'
        >
          <option value='en'>EN</option>
          <option value='ru'>RU</option>
        </select>
      </div>
    </header>
  );
}
