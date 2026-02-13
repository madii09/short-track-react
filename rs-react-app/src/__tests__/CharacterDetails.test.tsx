import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CharacterDetails } from '../pages/CharacterDetails';
import * as api from '../redux/services/charactersApi';
import type { CharacterDetails as CharacterDetailsType } from '../types/types';

vi.mock('../services/api');

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: {
      bg: 'bg-gray',
      textPrimary: 'text-white',
      textSecondary: 'text-gray',
    },
  }),
}));

const mockedFetchCharacterById = vi.mocked(api.fetchCharacterById);

const mockSetSearchParams = vi.fn();
const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual =
    await vi.importActual<typeof import('react-router-dom')>(
      'react-router-dom'
    );
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useSearchParams: () => [
      new URLSearchParams({ details: '1' }),
      mockSetSearchParams,
    ],
  };
});

describe('CharacterDetails', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders spinner while loading', async () => {
    const pendingPromise = new Promise<CharacterDetailsType>(() => {});
    mockedFetchCharacterById.mockReturnValue(pendingPromise);

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('spinner')).toBeInTheDocument();
    });
  });

  it('renders character details when fetch succeeds', async () => {
    const character: CharacterDetailsType = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth' },
      location: { name: 'Earth' },
      image: 'rick.png',
    };

    mockedFetchCharacterById.mockResolvedValueOnce(character);

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(character.name)).toBeInTheDocument()
    );

    expect(screen.getByText(`Status: ${character.status}`)).toBeInTheDocument();
    expect(
      screen.getByText(`Species: ${character.species}`)
    ).toBeInTheDocument();
    expect(screen.getByText(`Gender: ${character.gender}`)).toBeInTheDocument();
    expect(
      screen.getByText(`Origin: ${character.origin.name}`)
    ).toBeInTheDocument();
    expect(
      screen.getByText(`Location: ${character.location.name}`)
    ).toBeInTheDocument();

    const img = screen.getByRole('img', {
      name: character.name,
    }) as HTMLImageElement;
    expect(img.src).toContain(character.image);
  });

  it('renders error message when fetch fails', async () => {
    mockedFetchCharacterById.mockRejectedValueOnce(new Error('API error'));

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText('Failed to load character details.')
      ).toBeInTheDocument()
    );
  });

  it('calls navigate and removes details param on close', async () => {
    const character: CharacterDetailsType = {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth' },
      location: { name: 'Earth' },
      image: 'rick.png',
    };

    mockedFetchCharacterById.mockResolvedValueOnce(character);

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(character.name)).toBeInTheDocument()
    );

    const closeButton = screen.getByRole('button', { name: /close details/i });
    fireEvent.click(closeButton);

    expect(mockSetSearchParams).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith('..');
  });
});
