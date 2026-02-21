
import type { ApiResponse, CharacterItem, CharacterDetails } from '../types/types';

export async function getCharacters({
  page,
  search,
}: {
  page: number;
  search: string;
}): Promise<{ items: CharacterItem[]; totalPages: number }> {
  const query = search ? `?name=${encodeURIComponent(search)}&page=${page}` : `?page=${page}`;
  const res = await fetch(`https://rickandmortyapi.com/api/character/${query}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch characters: ${res.status}`);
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

export async function getCharacterById(id: string): Promise<CharacterDetails> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch character details: ${res.status}`);
  }

  const data = await res.json();

  return {
    id: data.id,
    name: data.name,
    gender: data.gender,
    species: data.species,
    image: data.image,
    status: data.status,
    origin: { name: data.origin.name },
    location: { name: data.location.name },
  };
}
