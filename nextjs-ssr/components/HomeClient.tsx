'use client';

import { useState, useEffect } from 'react';
import { CardList } from './CardList';
import DetailsClient from './DetailsClient';
import type { CharacterItem, CharacterDetails } from '../types/types';
import Header from './Header';
import { useRouter, useSearchParams } from 'next/navigation';
import { useThemeClasses } from '@/utils/theme';
import SelectedItemsFlyout from './SelectedItemsFlyout';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { addItem, removeItem } from '@/redux/selectedItems';

interface HomeClientProps {
  characters: CharacterItem[];
  totalPages: number;
}

export default function HomeClient({
  characters,
  totalPages,
}: HomeClientProps) {
  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [detailsCharacter, setDetailsCharacter] =
    useState<CharacterDetails | null>(null);
  const dispatch = useDispatch();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );

  const router = useRouter();
  const searchParams = useSearchParams();
  const classes = useThemeClasses();

  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';
  const [searchTerm, setSearchTerm] = useState(search);

  const getVisiblePages = () => {
    const pages: number[] = [];
    let start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);

    if (end - start < 4) start = Math.max(1, end - 4);

    for (let i = start; i <= end; i++) pages.push(i);

    return pages;
  };

  const handleSearch = () => {
    router.push(`/?search=${searchTerm}&page=1`);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPage));
    router.push(`/?${params.toString()}`, { scroll: false });
  };

  const handleSelectItem = (item: CharacterItem) => {
    const isSelected = selectedItems.some((i) => i.id === item.id);

    if (isSelected) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(addItem(item));
    }
  };

  useEffect(() => {
    if (!detailsId) return;

    let canceled = false;

    const fetchCharacter = async () => {
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/${detailsId}`,
      );
      if (!canceled && res.ok) {
        const data: CharacterDetails = await res.json();
        setDetailsCharacter(data);
      }
    };

    fetchCharacter();

    return () => {
      canceled = true;
    };
  }, [detailsId]);

  const handleClose = () => {
    setDetailsId(null);
    setDetailsCharacter(null);
  };

  return (
    <>
      <Header
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
      />

      <div className='pt-20 mb-10 flex gap-6 p-4 min-h-screen'>
        <div className={detailsId ? 'w-2/3' : 'w-full'}>
          <CardList
            items={characters}
            selectedItems={selectedItems}
            onCardClick={setDetailsId}
            onSelectItem={handleSelectItem}
          />

          {characters.length > 0 && (
            <div className='flex justify-center gap-2 mt-6 items-center'>
              <button
                disabled={page === 1}
                onClick={() => handlePageChange(page - 1)}
                className={`w-10 h-10 rounded-full cursor-pointer disabled:opacity-40 ${classes.card.bg} ${classes.card.textPrimary} hover:${classes.card.hoverBorder}`}
              >
                ‹
              </button>

              {getVisiblePages().map((p) => (
                <button
                  key={p}
                  onClick={() => handlePageChange(p)}
                  className={`w-10 h-10 rounded-full ${
                    p === page
                      ? 'bg-cyan-600 text-white'
                      : `${classes.card.bg} ${classes.card.textPrimary} hover:${classes.card.hoverBorder}`
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => handlePageChange(page + 1)}
                className={`w-10 h-10 rounded-full cursor-pointer disabled:opacity-40 ${classes.card.bg} ${classes.card.textPrimary} hover:${classes.card.hoverBorder}`}
              >
                ›
              </button>

              <button
                onClick={() => router.refresh()}
                className='ml-4 px-4 py-2 bg-cyan-600 text-white rounded-lg'
              >
                Refresh
              </button>
            </div>
          )}
        </div>

        {detailsId && detailsCharacter && (
          <aside className='w-1/3 p-4'>
            <DetailsClient character={detailsCharacter} onClose={handleClose} />
          </aside>
        )}

        <SelectedItemsFlyout />
      </div>
    </>
  );
}
