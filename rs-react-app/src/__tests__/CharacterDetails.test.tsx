import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, beforeEach, expect, vi } from 'vitest';
import { CharacterDetails } from '../pages/CharacterDetails';
import * as apiHooks from '../redux/services/charactersApi';
import type { CharacterDetails as CharacterDetailsType } from '../types/types';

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

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: {
      bg: 'bg-gray',
      textPrimary: 'text-white',
      textSecondary: 'text-gray',
    },
  }),
}));

const useGetCharacterByIdQueryMock = vi.spyOn(
  apiHooks,
  'useGetCharacterByIdQuery'
);

describe('CharacterDetails', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders spinner while loading', async () => {
    useGetCharacterByIdQueryMock.mockReturnValue({
      data: undefined,
      isLoading: true,
      isFetching: true,
      error: null,
      refetch: vi.fn(),
      currentData: undefined,
      isError: false,
      isSuccess: false,
      status: 'loading',
    });

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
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

    useGetCharacterByIdQueryMock.mockReturnValue({
      data: character,
      isLoading: false,
      isFetching: false,
      error: null,
      refetch: vi.fn(),
      currentData: undefined,
      isError: false,
      isSuccess: true,
      status: 'fulfilled',
    });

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
    useGetCharacterByIdQueryMock.mockReturnValue({
      data: undefined,
      isLoading: false,
      isFetching: false,
      error: true,
      refetch: vi.fn(),
      currentData: undefined,
      isError: true,
      isSuccess: false,
      status: 'rejected',
    });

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

  it('calls setSearchParams on close', async () => {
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

    useGetCharacterByIdQueryMock.mockReturnValue({
      data: character,
      isLoading: false,
      isFetching: false,
      error: null,
      refetch: vi.fn(),
      currentData: undefined,
      isError: false,
      isSuccess: true,
      status: 'fulfilled',
    });

    render(
      <MemoryRouter>
        <CharacterDetails />
      </MemoryRouter>
    );

    const closeButton = screen.getByRole('button', { name: /close details/i });
    fireEvent.click(closeButton);

    expect(mockSetSearchParams).toHaveBeenCalledWith(
      expect.any(URLSearchParams)
    );
  });
});
