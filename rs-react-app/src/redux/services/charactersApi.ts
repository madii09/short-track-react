import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  ApiResponse,
  CharacterDetails,
  CharacterItem,
} from '../../types/types';

const CACHE_TTL = Number(import.meta.env.VITE_API_CACHE_TTL) || 60;

export const charactersApi = createApi({
  reducerPath: 'charactersApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://rickandmortyapi.com/api/',
  }),
  tagTypes: ['Characters', 'Character'],

  endpoints: (builder) => ({
    getCharacters: builder.query<
      { items: CharacterItem[]; totalPages: number },
      { search: string; page: number }
    >({
      query: ({ search, page }) =>
        search
          ? `character/?name=${search}&page=${page}`
          : `character/?page=${page}`,

      transformResponse: (response: ApiResponse) => ({
        items: response.results.map((c) => ({
          id: c.id,
          name: c.name,
          gender: c.gender,
          species: c.species,
          image: c.image,
        })),
        totalPages: response.info.pages,
      }),

      providesTags: ['Characters'],

      keepUnusedDataFor: CACHE_TTL,
    }),

    getCharacterById: builder.query<CharacterDetails, string>({
      query: (id) => `character/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Character', id }],
      keepUnusedDataFor: CACHE_TTL,
    }),
  }),
});

export const { useGetCharactersQuery, useGetCharacterByIdQuery } =
  charactersApi;
