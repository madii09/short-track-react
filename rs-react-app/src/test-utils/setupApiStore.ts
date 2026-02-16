import { configureStore } from '@reduxjs/toolkit';
import { charactersApi } from '../redux/services/charactersApi';

export function setupApiStore() {
  const store = configureStore({
    reducer: {
      [charactersApi.reducerPath]: charactersApi.reducer,
    },
    middleware: (gDM) => gDM().concat(charactersApi.middleware),
  });

  return store;
}
