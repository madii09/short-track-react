import type { CharacterItem, CharacterDetails, ApiResponse } from '../../types/types';

export async function getCharacters(
  search = '',
  page = 1
): Promise<{ items: CharacterItem[]; totalPages: number }> {
  const url = search
    ? `https://rickandmortyapi.com/api/character/?name=${search}&page=${page}`
    : `https://rickandmortyapi.com/api/character/?page=${page}`;

  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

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

export async function getCharacterById(id: number): Promise<CharacterDetails> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  return res.json();
}