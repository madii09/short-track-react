'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useThemeClasses } from '@/utils/theme';

export default function NotFound() {
  const t = useTranslations();
  const classes = useThemeClasses();

  return (
    <div className='min-h-screen flex flex-col items-center justify-center px-6 text-center'>
      <h1 className='text-6xl font-extrabold text-cyan-600 mb-4'>404</h1>

      <h2 className={`text-2xl font-semibold mb-2 ${classes.card.textPrimary}`}>
        {t('notFound.title')}
      </h2>

      <p className={`mb-6 max-w-md ${classes.card.textSecondary}`}>
        {t('notFound.description')}
      </p>

      <Link
        href='/'
        className='px-6 py-3 rounded-lg bg-cyan-600 text-white font-medium shadow-md hover:bg-cyan-500 transition-all duration-300'
      >
        {t('notFound.home')}
      </Link>
    </div>
  );
}
