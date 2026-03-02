import HomeClient from '../../components/HomeClient';
import type { ApiResponse, CharacterItem } from '../../types/types';

interface HomePageProps {
  searchParams?:
    | { [key: string]: string | undefined }
    | Promise<{ [key: string]: string | undefined }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params =
    searchParams instanceof Promise ? await searchParams : (searchParams ?? {});

  const page = Number(params.page ?? 1);
  const search = params.search ?? '';

  try {
    const res = await fetch(
      `https://rickandmortyapi.com/api/character/?name=${search}&page=${page}`,
      { cache: 'no-store' },
    );

    if (!res.ok) throw new Error('Failed to fetch');

    const data: ApiResponse = await res.json();

    const characters: CharacterItem[] = data.results.map((c) => ({
      id: c.id,
      name: c.name,
      gender: c.gender,
      species: c.species,
      image: c.image,
    }));

    return <HomeClient characters={characters} totalPages={data.info.pages} />;
  } catch (err) {
    return <HomeClient characters={[]} totalPages={1} />;
  }
}
