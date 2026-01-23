import { describe, test, expect, vi, afterEach } from 'vitest';
import { fetchCharacters } from './api';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  test('returns mapped characters on success', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            gender: 'Male',
            species: 'Human',
            image: 'rick.png',
          },
        ],
      }),
    } as Response);

    const result = await fetchCharacters('rick');

    expect(result).toEqual([
      {
        id: 1,
        name: 'Rick Sanchez',
        gender: 'Male',
        species: 'Human',
        image: 'rick.png',
      },
    ]);
  });

  test('returns empty array on 404 response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
    } as Response);

    const result = await fetchCharacters('unknown');

    expect(result).toEqual([]);
  });

  test('throws error on non-404 failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchCharacters()).rejects.toThrow(
      'Failed to fetch characters'
    );
  });
});
