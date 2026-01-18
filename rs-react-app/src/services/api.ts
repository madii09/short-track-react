import { type ApiResponse, type CharacterItem } from '../types/types';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(search = ''): Promise<CharacterItem[]> {
  const url = search
    ? `${BASE_URL}/?name=${encodeURIComponent(search)}`
    : BASE_URL;

  const res = await fetch(url);

  if (res.status === 404) {
    return [];
  }

  if (!res.ok) {
    throw new Error('Failed to fetch characters');
  }

  const data: ApiResponse = await res.json();

  return data.results.map((c) => ({
    id: c.id,
    name: c.name,
    gender: c.gender,
    species: c.species,
    image: c.image,
  }));
}
