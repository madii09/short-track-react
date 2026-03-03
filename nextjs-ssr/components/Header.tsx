'use client';

import SearchBar from './SearchBar';
import { useTheme } from '../context/ThemeContext';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useThemeClasses } from '@/utils/theme';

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
  const classes = useThemeClasses();
  const router = useRouter();
  const pathname = usePathname() || '/';

  const segments = pathname.replace(/^\/|\/$/g, '').split('/');
  const currentLocale: 'en' | 'ru' = ['en', 'ru'].includes(segments[0])
    ? (segments[0] as 'en' | 'ru')
    : 'en';

  const handleLocaleChange = (newLocale: 'en' | 'ru') => {
    if (!pathname) return;

    router.replace(pathname, { locale: newLocale });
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
          className={`px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${classes.header.button}`}
        >
          {classes.header.button.includes('text-gray-100') ? '🌙' : '☀️'}
        </button>

        <div className='relative'>
          <select
            value={currentLocale}
            onChange={(e) => handleLocaleChange(e.target.value as 'en' | 'ru')}
            className={`appearance-none px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
              classes.header.button
            }`}
          >
            <option value='en'>EN</option>
            <option value='ru'>RU</option>
          </select>
        </div>
      </div>
    </header>
  );
}
