import { describe, it, expect } from 'vitest';
import reducer, { addItem, removeItem, clearAll } from '../redux/selectedItems';
import type { CharacterItem } from '../types/types';

describe('selectedItemsSlice', () => {
  const mockItem1: CharacterItem = {
    id: 1,
    name: 'Rick Sanchez',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/rick.png',
  };

  const mockItem2: CharacterItem = {
    id: 2,
    name: 'Morty Smith',
    gender: 'Male',
    species: 'Human',
    image: 'https://example.com/morty.png',
  };

  it('should return initial state', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(state).toEqual({ items: [] });
  });

  it('should add a new item if not already in state', () => {
    const state = reducer({ items: [] }, addItem(mockItem1));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(mockItem1);
  });

  it('should not add duplicate items', () => {
    const stateWithItem = { items: [mockItem1] };
    const state = reducer(stateWithItem, addItem(mockItem1));
    expect(state.items).toHaveLength(1);
  });

  it('should remove an item by id', () => {
    const initialState = { items: [mockItem1, mockItem2] };
    const state = reducer(initialState, removeItem(mockItem1.id));
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(mockItem2);
  });

  it('should clear all items', () => {
    const initialState = { items: [mockItem1, mockItem2] };
    const state = reducer(initialState, clearAll());
    expect(state.items).toHaveLength(0);
  });
});
