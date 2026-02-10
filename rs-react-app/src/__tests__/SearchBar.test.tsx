import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '../components/SearchBar';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../context/useTheme', () => ({
  useTheme: () => ({
    theme: 'light',
  }),
}));

describe('SearchBar', () => {
  const setup = () => {
    const onSearchTermChange = vi.fn();
    const onSearch = vi.fn();

    render(
      <MemoryRouter>
        <SearchBar
          searchTerm=""
          onSearchTermChange={onSearchTermChange}
          onSearch={onSearch}
        />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(
      'Search characters...'
    ) as HTMLInputElement;

    const button = screen.getByRole('button', { name: /search/i });

    return {
      input,
      button,
      onSearchTermChange,
      onSearch,
    };
  };

  it('renders input with provided value', () => {
    render(
      <MemoryRouter>
        <SearchBar
          searchTerm="Rick"
          onSearchTermChange={vi.fn()}
          onSearch={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByDisplayValue('Rick')).toBeInTheDocument();
  });

  it('calls onSearchTermChange when typing', () => {
    const { input, onSearchTermChange } = setup();

    fireEvent.change(input, { target: { value: 'Morty' } });

    expect(onSearchTermChange).toHaveBeenCalledOnce();
    expect(onSearchTermChange).toHaveBeenCalledWith('Morty');
  });

  it('calls onSearch when search button is clicked', () => {
    const { button, onSearch } = setup();

    fireEvent.click(button);

    expect(onSearch).toHaveBeenCalledOnce();
  });

  it('calls onSearch when Enter key is pressed', () => {
    const { input, onSearch } = setup();

    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(onSearch).toHaveBeenCalledOnce();
  });

  it('does not call onSearch for non-Enter key', () => {
    const { input, onSearch } = setup();

    fireEvent.keyDown(input, { key: 'a', code: 'KeyA' });

    expect(onSearch).not.toHaveBeenCalled();
  });
});
