import { afterEach, describe, expect, test, vi } from 'vitest';
import { fetchCharacters } from '../redux/services/charactersApi';
import { mockFetchFailure } from '../test-utils/mocks';
import type { CharacterItem } from '../types/types';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  test('returns mapped characters on success', async () => {
    const mockData = {
      info: { pages: 5 },
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          gender: 'Male',
          species: 'Human',
          image: 'rick.png',
        },
      ],
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    } as Response);

    const result = await fetchCharacters('rick');

    const expected: { items: CharacterItem[]; totalPages: number } = {
      items: mockData.results.map((c) => ({
        id: c.id,
        name: c.name,
        gender: c.gender,
        species: c.species,
        image: c.image,
      })),
      totalPages: mockData.info.pages,
    };

    expect(result).toEqual(expected);
  });

  test('returns empty array on 404 response', async () => {
    mockFetchFailure(404);

    const result = await fetchCharacters('unknown');

    expect(result).toEqual({ items: [], totalPages: 1 });
  });

  test('throws error on non-404 failure', async () => {
    mockFetchFailure(500);

    await expect(fetchCharacters()).rejects.toThrow(
      'Failed to fetch characters'
    );
  });
});
