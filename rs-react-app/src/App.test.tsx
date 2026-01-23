import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import App from './App';
import { fetchCharacters } from './services/api';

vi.mock('./services/api', () => ({
  fetchCharacters: vi.fn(),
}));

const mockedFetchCharacters = vi.mocked(fetchCharacters);

vi.mock('./components/SearchBar', () => ({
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

vi.mock('./components/CardList', () => ({
  CardList: ({ items }: { items: unknown[] }) => (
    <div data-testid="card-list">Items: {items.length}</div>
  ),
}));

vi.mock('./components/Spinner', () => ({
  Spinner: () => <div data-testid="spinner">Loading...</div>,
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  test('reads search term from localStorage on mount', async () => {
    localStorage.setItem('searchTerm', 'Rick');
    mockedFetchCharacters.mockResolvedValueOnce([]);

    render(<App />);

    expect(screen.getByLabelText('search-input')).toHaveValue('Rick');
  });

  test('shows spinner while loading data', async () => {
    mockedFetchCharacters.mockResolvedValueOnce([]);

    render(<App />);

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  test('renders results when API returns data', async () => {
    mockedFetchCharacters.mockResolvedValueOnce([
      {
        id: 1,
        name: 'Rick Sanchez',
        gender: 'Male',
        species: 'Human',
        image: 'https://example.com/rick.png',
      },
    ]);

    render(<App />);

    await waitFor(() =>
      expect(screen.getByTestId('card-list')).toBeInTheDocument()
    );

    expect(screen.getByText(/Items: 1/)).toBeInTheDocument();
  });

  test('shows error message when API returns empty array', async () => {
    localStorage.setItem('searchTerm', 'Unknown');
    mockedFetchCharacters.mockResolvedValueOnce([]);

    render(<App />);

    await waitFor(() =>
      expect(
        screen.getByText("No results found for 'Unknown'")
      ).toBeInTheDocument()
    );
  });

  test('shows error message when API call fails', async () => {
    mockedFetchCharacters.mockRejectedValueOnce(new Error('API error'));

    render(<App />);

    await waitFor(() =>
      expect(
        screen.getByText('Failed to load data. Please try again.')
      ).toBeInTheDocument()
    );
  });

  test('updates search term and triggers new search', async () => {
    const user = userEvent.setup();

    mockedFetchCharacters.mockResolvedValueOnce([]);
    render(<App />);

    const input = screen.getByLabelText('search-input');
    await user.clear(input);
    await user.type(input, 'Morty');
    await user.click(screen.getByText('Search'));

    expect(localStorage.getItem('searchTerm')).toBe('Morty');
    expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Morty');
  });

  test('does not refetch if search term is same as last search', async () => {
    localStorage.setItem('searchTerm', 'Rick');
    mockedFetchCharacters.mockResolvedValue([]);

    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByText('Search'));

    expect(mockedFetchCharacters).toHaveBeenCalledTimes(1);
  });
});
