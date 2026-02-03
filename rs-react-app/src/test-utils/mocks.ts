import { vi } from 'vitest';

export const mockFetchSuccess = (results: unknown[]) => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => ({ results }),
  } as Response);
};

export const mockFetchFailure = (status: number) => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
    ok: false,
    status,
  } as Response);
};
