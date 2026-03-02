import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFoundPage() {
  const t = await getTranslations('notFound');

  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <h1>404</h1>
      <h2>{t('title')}</h2>
      <p>{t('description')}</p>

      <Link href='/'>{t('home')}</Link>
    </div>
  );
}
