import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type SelectedItem } from './types';

interface SelectedItemsState {
  items: SelectedItem[];
}

const initialState: SelectedItemsState = {
  items: [],
};

const selectedItemsSlice = createSlice({
  name: 'selectedItems',
  initialState,
  reducers: {
    selectItem(state, action: PayloadAction<SelectedItem>) {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    unselectItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearSelection(state) {
      state.items = [];
    },
  },
});

export const { selectItem, unselectItem, clearSelection } =
  selectedItemsSlice.actions;

export default selectedItemsSlice.reducer;
