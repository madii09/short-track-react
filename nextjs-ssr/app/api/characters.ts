
import type { CharacterItem, ApiResponse } from '../../types/types';

export async function getCharacters({
  page,
  search,
}: {
  page: number;
  search: string;
}): Promise<{ items: CharacterItem[]; totalPages: number }> {
  const url = search
    ? `https://rickandmortyapi.com/api/character/?name=${search}&page=${page}`
    : `https://rickandmortyapi.com/api/character/?page=${page}`;

  const res = await fetch(url, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('Failed to fetch characters');
  }

  const data: ApiResponse = await res.json();

  return {
    items: data.results.map((c) => ({
      id: c.id,
      name: c.name,
      gender: c.gender,
      species: c.species,
      image: c.image,
    })),
    totalPages: data.info.pages,
  };
}
