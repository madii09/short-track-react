import { describe, test, expect, vi, beforeEach } from 'vitest';
import { setupApiStore } from '../test-utils/setupApiStore';
import { charactersApi } from '../redux/services/charactersApi';

describe('charactersApi - getCharacters', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  test('successfully fetches character by ID', async () => {
    const mockCharacter = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth' },
      location: { name: 'Earth' },
      image: 'rick.png',
    };

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(mockCharacter), { status: 200 })
    );

    const store = setupApiStore();

    const result = await store
      .dispatch(charactersApi.endpoints.getCharacterById.initiate('1'))
      .unwrap();

    expect(result).toEqual(mockCharacter);
  });

  test('handles API error for getCharacterById', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Internal Server Error' }),
    } as Response);

    const store = setupApiStore();

    const result = await store.dispatch(
      charactersApi.endpoints.getCharacterById.initiate('1')
    );

    expect(result.error).toBeDefined();
  });

  test('caches identical requests', async () => {
    const mockData = {
      info: { pages: 1 },
      results: [],
    };

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify(mockData), { status: 200 })
      );

    const store = setupApiStore();

    await store.dispatch(
      charactersApi.endpoints.getCharacters.initiate({ search: '', page: 1 })
    );

    await store.dispatch(
      charactersApi.endpoints.getCharacters.initiate({ search: '', page: 1 })
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  test('invalidates cache and refetches after invalidation', async () => {
    const mockData = {
      info: { pages: 1 },
      results: [],
    };

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(
        new Response(JSON.stringify(mockData), { status: 200 })
      );

    const store = setupApiStore();

    await store.dispatch(
      charactersApi.endpoints.getCharacters.initiate({ search: '', page: 1 })
    );

    store.dispatch(charactersApi.util.invalidateTags(['Characters']));

    await store.dispatch(
      charactersApi.endpoints.getCharacters.initiate({ search: '', page: 1 })
    );

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
