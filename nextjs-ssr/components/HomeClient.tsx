'use client';

import { useState } from 'react';
import { CardList } from './CardList';
import DetailsClient from './DetailsClient';
import type { CharacterItem } from '../types/types';
import Header from './Header';
import { useRouter, useSearchParams } from 'next/navigation';
import { useThemeClasses } from '@/utils/theme';
import SelectedItemsFlyout from './SelectedItemsFlyout';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { addItem, removeItem } from '@/redux/selectedItems';
import Spinner from './Spinner';
import {
  useGetCharactersQuery,
  useGetCharacterByIdQuery,
} from '@/redux/services/charactersApi';

export default function HomeClient() {
  const dispatch = useDispatch();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );
  const classes = useThemeClasses();
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get('search') ?? '';
  const initialPage = Number(searchParams.get('page') ?? 1);

  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeSearch, setActiveSearch] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);

  const { data, isLoading, isFetching, refetch } = useGetCharactersQuery(
    { search: activeSearch, page: currentPage },
    { refetchOnMountOrArgChange: false },
  );

  const { data: detailsCharacter, isLoading: loadingDetails } =
    useGetCharacterByIdQuery(detailsId?.toString() ?? '', { skip: !detailsId });

  const totalPages = data?.totalPages ?? 1;
  const characters = data?.items ?? [];

  const getVisiblePages = () => {
    const pages: number[] = [];
    let start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const handleSearch = () => {
    if (searchTerm === activeSearch) return;
    setActiveSearch(searchTerm);
    setCurrentPage(1);
    router.push(`/?search=${searchTerm}&page=1`);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleSelectItem = (item: CharacterItem) => {
    const isSelected = selectedItems.some((i) => i.id === item.id);
    if (isSelected) dispatch(removeItem(item.id));
    else dispatch(addItem(item));
  };

  const handleClose = () => setDetailsId(null);

  return (
    <>
      <Header
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
      />

      <div className='pt-20 mb-10 flex gap-6 p-4 min-h-screen'>
        <div className={detailsId ? 'w-2/3' : 'w-full'}>
          {isLoading ? (
            <Spinner />
          ) : (
            <>
              {isFetching && <Spinner />}
              <CardList
                items={characters}
                selectedItems={selectedItems}
                onCardClick={setDetailsId}
                onSelectItem={handleSelectItem}
              />
            </>
          )}

          {characters.length > 0 && (
            <div className='flex justify-center gap-2 mt-6 items-center'>
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className={`w-10 h-10 rounded-full disabled:opacity-40 ${classes.card.bg} ${classes.card.textPrimary}`}
              >
                ‹
              </button>

              {getVisiblePages().map((p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`w-10 h-10 rounded-full ${
                    p === currentPage
                      ? 'bg-cyan-600 text-white'
                      : `${classes.card.bg} ${classes.card.textPrimary}`
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className={`w-10 h-10 rounded-full disabled:opacity-40 ${classes.card.bg} ${classes.card.textPrimary}`}
              >
                ›
              </button>

              <button
                onClick={() => refetch()}
                className='ml-4 px-4 py-2 bg-cyan-600 text-white rounded-lg cursor-pointer'
              >
                Refresh
              </button>
            </div>
          )}
        </div>

        {detailsId && (
          <aside className='w-1/3 p-4'>
            {loadingDetails ? (
              <Spinner />
            ) : detailsCharacter ? (
              <DetailsClient
                character={detailsCharacter}
                onClose={handleClose}
              />
            ) : null}
          </aside>
        )}

        <SelectedItemsFlyout />
      </div>
    </>
  );
}
