import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Header } from '../components/Header';

const toggleThemeMock = vi.fn();

vi.mock('../context/useTheme', () => ({
  useTheme: () => ({
    theme: 'dark',
    toggleTheme: toggleThemeMock,
  }),
}));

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
        data-testid="search-input"
        value={searchTerm}
        onChange={(e) => onSearchTermChange(e.target.value)}
      />
      <button data-testid="search-button" onClick={onSearch}>
        Search
      </button>
    </div>
  ),
}));

describe('Header', () => {
  it('renders SearchBar', () => {
    render(
      <Header searchTerm="" onSearchTermChange={vi.fn()} onSearch={vi.fn()} />
    );

    expect(screen.getByTestId('search-input')).toBeInTheDocument();
    expect(screen.getByTestId('search-button')).toBeInTheDocument();
  });

  it('calls onSearchTermChange when typing', () => {
    const onSearchTermChange = vi.fn();

    render(
      <Header
        searchTerm=""
        onSearchTermChange={onSearchTermChange}
        onSearch={vi.fn()}
      />
    );

    fireEvent.change(screen.getByTestId('search-input'), {
      target: { value: 'Rick' },
    });

    expect(onSearchTermChange).toHaveBeenCalledOnce();
    expect(onSearchTermChange).toHaveBeenCalledWith('Rick');
  });

  it('calls onSearch when search button is clicked', () => {
    const onSearch = vi.fn();

    render(
      <Header searchTerm="" onSearchTermChange={vi.fn()} onSearch={onSearch} />
    );

    fireEvent.click(screen.getByTestId('search-button'));

    expect(onSearch).toHaveBeenCalledOnce();
  });

  it('shows moon icon when theme is dark', () => {
    render(
      <Header searchTerm="" onSearchTermChange={vi.fn()} onSearch={vi.fn()} />
    );

    expect(screen.getByText('🌙')).toBeInTheDocument();
  });

  it('calls toggleTheme when theme button is clicked', () => {
    render(
      <Header searchTerm="" onSearchTermChange={vi.fn()} onSearch={vi.fn()} />
    );

    fireEvent.click(screen.getByText('🌙'));

    expect(toggleThemeMock).toHaveBeenCalledOnce();
  });
});
