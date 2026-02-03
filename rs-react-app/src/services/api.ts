import type {
  ApiResponse,
  CharacterDetails,
  CharacterItem,
} from '../types/types';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(
  search = '',
  page = 1
): Promise<{ items: CharacterItem[]; totalPages: number }> {
  const url = search
    ? `${BASE_URL}/?name=${encodeURIComponent(search)}&page=${page}`
    : `${BASE_URL}/?page=${page}`;

  const res = await fetch(url);

  if (res.status === 404) {
    return { items: [], totalPages: 1 };
  }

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

export async function fetchCharacterById(
  id: string
): Promise<CharacterDetails> {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok) {
    throw new Error('Failed to fetch character');
  }

  return res.json();
}
