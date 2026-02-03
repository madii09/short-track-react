import { render, screen } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { CardList } from '../components/CardList';
import type { CharacterItem } from '../types/types';
import { fireEvent } from '@testing-library/react';

const mockItems: CharacterItem[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/rick.png',
  },
  {
    id: 2,
    name: 'Morty Smith',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/morty.png',
  },
];

describe('CardList', () => {
  test('renders correct number of cards', () => {
    render(<CardList items={mockItems} />);

    expect(screen.getAllByRole('img')).toHaveLength(2);
  });

  test('renders character name, gender, and species', () => {
    render(<CardList items={mockItems} />);

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Morty Smith')).toBeInTheDocument();
    expect(screen.getAllByText(/Gender:\s*Male/i)).toHaveLength(2);
    expect(screen.getAllByText(/Species:\s*Human/i)).toHaveLength(2);
  });

  test('renders character images with correct alt text', () => {
    render(<CardList items={mockItems} />);

    const rickImage = screen.getByAltText('Rick Sanchez');
    const mortyImage = screen.getByAltText('Morty Smith');

    expect(rickImage).toHaveAttribute('src', mockItems[0].image);
    expect(mortyImage).toHaveAttribute('src', mockItems[1].image);
  });

  test('renders empty list when no items are provided', () => {
    render(<CardList items={[]} />);

    expect(screen.queryAllByRole('img')).toHaveLength(0);
  });
  test('calls onSelectItem when card is clicked', () => {
    const onSelectItem = vi.fn();

    render(<CardList items={mockItems} onSelectItem={onSelectItem} />);

    fireEvent.click(screen.getByText('Rick Sanchez'));

    expect(onSelectItem).toHaveBeenCalledOnce();
    expect(onSelectItem).toHaveBeenCalledWith(1);
  });
});
