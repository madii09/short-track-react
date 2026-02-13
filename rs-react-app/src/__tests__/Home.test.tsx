import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { CharacterDetails } from '../pages/CharacterDetails';
import Home from '../pages/Home';
import * as api from '../redux/services/charactersApi';
import type { CharacterItem } from '../types/types';

vi.mock('../services/api');
const mockedFetchCharacters = vi.mocked(api.fetchCharacters);

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: {
      bg: 'bg',
      textPrimary: 'text',
      hoverBorder: 'hover',
    },
    mainBg: 'main-bg',
  }),
}));

vi.mock('react-redux', () => ({
  useDispatch: () => vi.fn(),
  useSelector: () => [],
}));

vi.mock('../components/Header', () => ({
  Header: ({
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

vi.mock('../components/SelectedItemsFlyout', () => ({
  SelectedItemsFlyout: () => <div data-testid="flyout" />,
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
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      (screen.getByLabelText('search-input') as HTMLInputElement).value
    ).toBe('Rick');
  });

  test('renders spinner while loading', async () => {
    mockedFetchCharacters.mockResolvedValueOnce({ items: [], totalPages: 1 });
    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        {' '}
        <Routes>
          {' '}
          <Route path="/" element={<Home />}>
            {' '}
            <Route path="details" element={<CharacterDetails />} />{' '}
          </Route>{' '}
        </Routes>{' '}
      </MemoryRouter>
    );
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument()
    );
  });

  test('renders results after successful fetch', async () => {
    mockedFetchCharacters.mockResolvedValueOnce({
      items: [
        { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
      ],
      totalPages: 1,
    });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(screen.getByText(/Items: 1/)).toBeInTheDocument()
    );
  });

  test('shows error when no results found', async () => {
    localStorage.setItem('searchTerm', 'Unknown');
    mockedFetchCharacters.mockResolvedValueOnce({ items: [], totalPages: 1 });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByText("No results found for 'Unknown'")
    ).toBeInTheDocument();
  });

  test('updates search term and triggers fetch', async () => {
    mockedFetchCharacters.mockResolvedValue({ items: [], totalPages: 1 });
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    const input = screen.getByLabelText('search-input');
    await user.clear(input);
    await user.type(input, 'Morty');
    await user.click(screen.getByText('Search'));

    expect(localStorage.getItem('searchTerm')).toBe('Morty');
    expect(mockedFetchCharacters).toHaveBeenLastCalledWith('Morty', 1);
  });
  test('pagination buttons change page', async () => {
    mockedFetchCharacters.mockResolvedValue({
      items: [
        { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
        { id: 2, name: 'Morty', gender: 'Male', species: 'Human', image: 'x' },
      ],
      totalPages: 5,
    });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    const nextButton = await screen.findByText((c) => c === '›');

    await userEvent.click(nextButton);

    expect(mockedFetchCharacters).toHaveBeenLastCalledWith('', 2);
  });
});
