'use client';

import { useState, useEffect } from 'react';
import { CardList } from './CardList';
import DetailsClient from '../components/Details';
import type { CharacterItem, CharacterDetails } from '../types/types';
import Header from './Header';
import { useThemeClasses } from '@/utils/theme';
import SelectedItemsFlyout from './SelectedItemsFlyout';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { addItem, removeItem } from '@/redux/selectedItems';
import Spinner from './Spinner';
import { getCharacters, getCharacterById } from '@/app/lib/characters';

interface HomeClientProps {
  initialData: { items: CharacterItem[]; totalPages: number };
  initialSearch: string;
  initialPage: number;
}

export default function HomeClient({
  initialData,
  initialSearch,
  initialPage,
}: HomeClientProps) {
  const dispatch = useDispatch();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );
  const classes = useThemeClasses();

  const [detailsId, setDetailsId] = useState<number | null>(null);
  const [detailsCharacter, setDetailsCharacter] =
    useState<CharacterDetails | null>(null);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeSearch, setActiveSearch] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [characters, setCharacters] = useState<CharacterItem[]>(
    initialData.items,
  );
  const [totalPages, setTotalPages] = useState(initialData.totalPages);
  const [loading, setLoading] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const fetchCharacters = async (search: string, page: number) => {
    setLoading(true);
    try {
      const data = await getCharacters(search, page);
      setCharacters(data.items);
      setTotalPages(data.totalPages);

      const url = new URL(window.location.href);
      url.searchParams.set('search', search);
      url.searchParams.set('page', String(page));
      window.history.replaceState(null, '', url.toString());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCharacterDetails = async (id: number) => {
    setLoadingDetails(true);
    try {
      const data = await getCharacterById(id);
      setDetailsCharacter(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleSearch = () => {
    if (searchTerm === activeSearch) return;
    setActiveSearch(searchTerm);
    setCurrentPage(1);
    fetchCharacters(searchTerm, 1);
  };

  const handlePageChange = async (page: number) => {
    const scrollPos = window.scrollY;
    setCurrentPage(page);
    await fetchCharacters(activeSearch, page);
    window.scrollTo(0, scrollPos);
  };

  const handleSelectItem = (item: CharacterItem) => {
    const isSelected = selectedItems.some((i) => i.id === item.id);
    if (isSelected) dispatch(removeItem(item.id));
    else dispatch(addItem(item));
  };

  const handleClose = () => setDetailsId(null);

  useEffect(() => {
    if (detailsId !== null) fetchCharacterDetails(detailsId);
    else setDetailsCharacter(null);
  }, [detailsId]);

  const getVisiblePages = () => {
    const pages: number[] = [];
    let start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <>
      <Header
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
      />

      <div className='pt-20 mb-10 flex gap-6 p-4 min-h-screen overflow-auto'>
        <div className={detailsId ? 'w-2/3' : 'w-full'}>
          {loading ? (
            <Spinner />
          ) : (
            <CardList
              items={characters}
              selectedItems={selectedItems}
              onCardClick={setDetailsId}
              onSelectItem={handleSelectItem}
            />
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
                onClick={() => fetchCharacters(activeSearch, currentPage)}
                className='ml-4 px-4 py-2 bg-cyan-600 text-white rounded-lg cursor-pointer'
              >
                Refresh
              </button>
            </div>
          )}
        </div>

        {detailsId && (
          <aside className='w-1/3 p-3'>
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
