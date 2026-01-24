import { describe, test, expect, vi, afterEach } from 'vitest';
import { fetchCharacters } from '../services/api';
import { mockFetchSuccess, mockFetchFailure } from '../test-utils/mocks';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchCharacters', () => {
  test('returns mapped characters on success', async () => {
    mockFetchSuccess([
      {
        id: 1,
        name: 'Rick Sanchez',
        gender: 'Male',
        species: 'Human',
        image: 'rick.png',
      },
    ]);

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
    mockFetchFailure(404);

    const result = await fetchCharacters('unknown');

    expect(result).toEqual([]);
  });

  test('throws error on non-404 failure', async () => {
    mockFetchFailure(500);

    await expect(fetchCharacters()).rejects.toThrow(
      'Failed to fetch characters'
    );
  });
});
