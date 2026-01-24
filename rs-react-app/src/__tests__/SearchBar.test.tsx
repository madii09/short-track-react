import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '../components/SearchBar';

describe('SearchBar', () => {
  const setup = () => {
    const onSearchTermChange = vi.fn();
    const onSearch = vi.fn();

    render(
      <SearchBar
        searchTerm=""
        onSearchTermChange={onSearchTermChange}
        onSearch={onSearch}
      />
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
      <SearchBar
        searchTerm="Rick"
        onSearchTermChange={vi.fn()}
        onSearch={vi.fn()}
      />
    );

    const input = screen.getByDisplayValue('Rick');
    expect(input).toBeInTheDocument();
  });

  it('calls onSearchTermChange when typing', () => {
    const { input, onSearchTermChange } = setup();

    fireEvent.change(input, {
      target: { value: 'Morty' },
    });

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

    fireEvent.keyDown(input, {
      key: 'Enter',
      code: 'Enter',
      charCode: 13,
    });

    expect(onSearch).toHaveBeenCalledOnce();
  });
  it('does not call onSearch when a non-Enter key is pressed', () => {
    const { input, onSearch } = setup();

    fireEvent.keyDown(input, {
      key: 'a',
      code: 'KeyA',
      charCode: 65,
    });

    expect(onSearch).not.toHaveBeenCalled();
  });
});
