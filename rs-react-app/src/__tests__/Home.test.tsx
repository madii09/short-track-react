import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import Home from '../pages/Home';
import { CharacterDetails } from '../pages/CharacterDetails';
import type { CharacterItem } from '../types/types';
import * as apiHooks from '../redux/services/charactersApi';
import * as reactRedux from 'react-redux';

const useGetCharactersQueryMock = vi.spyOn(apiHooks, 'useGetCharactersQuery');

interface HeaderProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: () => void;
}

const mockUseGetCharactersQuery = (
  data?: { items: CharacterItem[]; totalPages: number },
  isLoading = false
) => ({
  data,
  isLoading,
  isFetching: isLoading,
  error: null,
  refetch: vi.fn(),
  currentData: data,
  isError: false,
  isSuccess: !isLoading && !!data,
  status: isLoading ? 'loading' : 'fulfilled',
});

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: { bg: 'bg', textPrimary: 'text', hoverBorder: 'hover' },
    mainBg: 'main-bg',
  }),
}));

vi.mock('react-redux', () => ({
  useDispatch: () => vi.fn(),
  useSelector: vi.fn().mockReturnValue([]),
}));

vi.mock('../components/Header', () => ({
  Header: ({ searchTerm, onSearchTermChange, onSearch }: HeaderProps) => (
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
  CardList: ({
    items,
    onSelectItem,
  }: {
    items: CharacterItem[];
    selectedItems?: CharacterItem[];
    onCardClick?: (id: number) => void;
    onSelectItem?: (item: CharacterItem) => void;
  }) => (
    <div>
      {items.map((i) => (
        <button
          key={i.id}
          data-testid={`card-${i.id}`}
          onClick={() => onSelectItem?.(i)}
        >
          {i.name}
        </button>
      ))}
    </div>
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

    useGetCharactersQueryMock.mockReturnValue(mockUseGetCharactersQuery());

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
    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery(undefined, true)
    );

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
  });

  test('renders results after successful fetch', async () => {
    const mockData = {
      items: [
        { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
      ],
      totalPages: 1,
    };

    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery(mockData)
    );

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => expect(screen.getByText(/Rick/)).toBeInTheDocument());
  });

  test('updates search term and triggers fetch', async () => {
    const user = userEvent.setup();

    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery({ items: [], totalPages: 1 })
    );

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
  });

  test('pagination buttons change page', async () => {
    const user = userEvent.setup();

    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery({
        items: [
          { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
          {
            id: 2,
            name: 'Morty',
            gender: 'Male',
            species: 'Human',
            image: 'x',
          },
        ],
        totalPages: 5,
      })
    );

    const PageDisplay = () => {
      const location = useLocation();
      return (
        <div data-testid="current-page">
          {new URLSearchParams(location.search).get('page')}
        </div>
      );
    };

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <PageDisplay />
              </>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    const nextButton = screen.getByText('›');
    await user.click(nextButton);

    await waitFor(() =>
      expect(screen.getByTestId('current-page').textContent).toBe('2')
    );
  });

  test('renders error message when API fails', async () => {
    useGetCharactersQueryMock.mockReturnValue({
      data: undefined,
      isLoading: false,
      isFetching: false,
      error: { status: 500, data: 'Server error' },
      refetch: vi.fn(),
      currentData: undefined,
      isError: true,
      isSuccess: false,
      status: 'rejected',
    });

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByText('Failed to load data. Please try again.')
    ).toBeInTheDocument();
  });

  test('renders character details sidebar when detailsId exists', async () => {
    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery({ items: [], totalPages: 1 })
    );

    render(
      <MemoryRouter initialEntries={['/?page=1&details=1']}>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="details" element={<CharacterDetails />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    const aside = screen.getByRole('complementary');
    expect(aside).toBeInTheDocument();
  });

  test('selects and deselects an item', async () => {
    const mockDispatch = vi.fn();
    vi.spyOn(reactRedux, 'useDispatch').mockReturnValue(mockDispatch);

    const mockData = {
      items: [
        { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
      ],
      totalPages: 1,
    };

    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery(mockData)
    );

    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    const itemButton = screen.getByTestId('card-1');
    await user.click(itemButton);
    await user.click(itemButton);

    expect(mockDispatch).toHaveBeenCalledTimes(2);
  });

  test('calls invalidateTags when refresh button is clicked', async () => {
    const mockDispatch = vi.fn();
    vi.spyOn(reactRedux, 'useDispatch').mockReturnValue(mockDispatch);

    useGetCharactersQueryMock.mockReturnValue(
      mockUseGetCharactersQuery({
        items: [
          { id: 1, name: 'Rick', gender: 'Male', species: 'Human', image: 'x' },
        ],
        totalPages: 1,
      })
    );

    render(
      <MemoryRouter initialEntries={['/?page=1']}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    );

    const refreshButton = screen.getByText('Refresh');
    await userEvent.click(refreshButton);

    expect(mockDispatch).toHaveBeenCalled();
  });
});
