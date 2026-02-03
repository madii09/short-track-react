import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, beforeEach, vi } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import { CharacterDetails } from '../pages/CharacterDetails';
import type { CharacterItem } from '../types/types';
import * as api from '../services/api';

vi.mock('../services/api');
const mockedFetchCharacters = vi.mocked(api.fetchCharacters);

vi.mock('../components/SearchBar', () => ({
  SearchBar: ({
    searchTerm,
    onSearchTermChange,
    onSearch,
  }: {
    searchTerm: string;
    onSearchTermChange: (value: string) => void;
    onSearch: () => void;
  }) => (
    <div>
      <input
        aria-label="search-input"
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
      />
      <button onClick={onSearch}>Search</button>
    </div>
  ),
}));

vi.mock('../components/CardList', () => ({
  CardList: ({ items }: { items: CharacterItem[] }) => (
    <div data-testid="card-list">Items: {items.length}</div>
  ),
}));

vi.mock('../components/Spinner', () => ({
  Spinner: () => <div data-testid="spinner">Loading...</div>,
}));

describe('Home Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  test('loads searchTerm from localStorage on mount', async () => {
    localStorage.setItem('searchTerm', 'Rick');
    mockedFetchCharacters.mockResolvedValueOnce({ items: [], totalPages: 1 });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const input = screen.getByLabelText('search-input') as HTMLInputElement;
    expect(input.value).toBe('Rick');
  });

  test('renders spinner while loading', async () => {
    mockedFetchCharacters.mockResolvedValueOnce({ items: [], totalPages: 1 });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument()
    );
  });

  test('renders results after successful fetch', async () => {
    const results: CharacterItem[] = [
      { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'img' },
    ];
    mockedFetchCharacters.mockResolvedValueOnce({
      items: results,
      totalPages: 1,
    });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => screen.getByTestId('card-list'));
    expect(screen.getByText(/Items: 1/)).toBeInTheDocument();
  });

  test('shows error message when no results found', async () => {
    localStorage.setItem('searchTerm', 'Unknown');
    mockedFetchCharacters.mockResolvedValueOnce({ items: [], totalPages: 1 });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText("No results found for 'Unknown'")
      ).toBeInTheDocument()
    );
  });

  test('shows error when API call fails', async () => {
    mockedFetchCharacters.mockRejectedValueOnce(new Error('API error'));

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(
        screen.getByText('Failed to load data. Please try again.')
      ).toBeInTheDocument()
    );
  });

  test('updates searchTerm and triggers new fetch', async () => {
    const results: CharacterItem[] = [];
    mockedFetchCharacters.mockResolvedValueOnce({
      items: results,
      totalPages: 1,
    });

    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const input = screen.getByLabelText('search-input') as HTMLInputElement;
    await user.clear(input);
    await user.type(input, 'Morty');
    await user.click(screen.getByText('Search'));

    expect(localStorage.getItem('searchTerm')).toBe('Morty');
    expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Morty', 1);
  });
});
