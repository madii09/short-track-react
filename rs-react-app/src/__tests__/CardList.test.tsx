import { render, screen, fireEvent } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { CardList } from '../components/CardList';
import type { CharacterItem } from '../types/types';

vi.mock('../utils/theme', () => ({
  useThemeClasses: () => ({
    card: {
      bg: 'bg',
      hoverBorder: 'border-hover',
      overlayHover: 'overlay',
      bodyBg: 'body',
      textPrimary: 'text-primary',
      textSecondary: 'text-secondary',
    },
  }),
}));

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

  test('renders images with correct alt and src', () => {
    render(<CardList items={mockItems} />);

    expect(screen.getByAltText('Rick Sanchez')).toHaveAttribute(
      'src',
      mockItems[0].image
    );
    expect(screen.getByAltText('Morty Smith')).toHaveAttribute(
      'src',
      mockItems[1].image
    );
  });

  test('renders empty grid when items list is empty', () => {
    render(<CardList items={[]} />);

    expect(screen.queryAllByRole('img')).toHaveLength(0);
  });

  test('calls onCardClick with correct id when card is clicked', () => {
    const onCardClick = vi.fn();

    render(<CardList items={mockItems} onCardClick={onCardClick} />);

    fireEvent.click(screen.getByText('Rick Sanchez'));

    expect(onCardClick).toHaveBeenCalledOnce();
    expect(onCardClick).toHaveBeenCalledWith(1);
  });

  test('calls onSelectItem with correct item when checkbox is clicked', () => {
    const onSelectItem = vi.fn();

    render(<CardList items={mockItems} onSelectItem={onSelectItem} />);

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    expect(onSelectItem).toHaveBeenCalledOnce();
    expect(onSelectItem).toHaveBeenCalledWith(mockItems[0]);
  });
});
