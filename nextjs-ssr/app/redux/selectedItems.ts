
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CharacterItem } from '../../types/types';

interface SelectedItemsState {
  items: CharacterItem[];
}

const initialState: SelectedItemsState = {
  items: [],
};

const selectedItemsSlice = createSlice({
  name: 'selectedItems',
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CharacterItem>) => {
      if (!state.items.find((i) => i.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearAll: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, removeItem, clearAll } = selectedItemsSlice.actions;
export default selectedItemsSlice.reducer;
