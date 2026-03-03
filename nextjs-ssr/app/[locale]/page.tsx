import HomeClient from '../../components/HomeClient';
import { getCharacters } from '../lib/characters';

interface PageProps {
  params: { locale: string };
  searchParams?: { search?: string; page?: string };
}

export default async function HomePage({ searchParams }: PageProps) {
  const search = searchParams?.search ?? '';
  const page = Number(searchParams?.page ?? 1);

  const initialData = await getCharacters(search, page);

  return (
    <HomeClient
      initialData={initialData}
      initialSearch={search}
      initialPage={page}
    />
  );
}
