import { getCharacters } from '../lib/serverApi';
import ThemeWrapper from '@/components/context/ThemeWrapper';
import Home from './home/page';
import { CharacterItem } from '@/types/types';

interface PageProps {
  searchParams: { page?: string; search?: string; details?: string };
}

export default async function Page({ searchParams }: PageProps) {
  const page = Number(searchParams?.page ?? 1);
  const search = searchParams?.search ?? '';
  const detailsId = searchParams?.details ?? null;

  const data: { items: CharacterItem[]; totalPages: number } =
    await getCharacters({
      page,
      search,
    });

  return (
    <ThemeWrapper>
      <Home
        initialData={data}
        page={page}
        search={search}
        detailsId={detailsId}
      />
    </ThemeWrapper>
  );
}
