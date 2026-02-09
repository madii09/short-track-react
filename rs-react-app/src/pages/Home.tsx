import { useState, useEffect, useCallback } from 'react';
import { Outlet, useNavigate, useSearchParams } from 'react-router-dom';
import { CardList } from '../components/CardList';
import { Spinner } from '../components/Spinner';
import { fetchCharacters } from '../services/api';
import { type CharacterItem } from '../types/types';
import { useLocalStorage } from '../hook/useLocalStorage';
import { Header } from '../components/Header';
import { useThemeClasses } from '../utils/theme';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { addItem, removeItem } from '../redux/selectedItems';
import { SelectedItemsFlyout } from '../components/SelectedItemsFlyout';

export default function Home() {
  const [searchTerm, setSearchTerm] = useLocalStorage('searchTerm', '');
  const [inputValue, setInputValue] = useState(searchTerm);
  const [results, setResults] = useState<CharacterItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get('page')) || 1;
  const detailsId = searchParams.get('details');
  const isDetailsOpen = Boolean(detailsId);
  const classes = useThemeClasses();

  const navigate = useNavigate();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items
  );
  const dispatch = useDispatch();

  const fetchData = useCallback(async (term: string, pageNumber: number) => {
    setLoading(true);
    setError(null);
    try {
      const trimmed = term.trim();
      const { items, totalPages } = await fetchCharacters(trimmed, pageNumber);
      setResults(items);
      setTotalPages(totalPages);
      if (items.length === 0 && trimmed) {
        setError(`No results found for '${trimmed}'`);
      }
    } catch {
      setError('Failed to load data. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedTerm = searchTerm;
    fetchData(savedTerm, page);
  }, [page, fetchData, searchTerm]);

  const handleSearchTermChange = (term: string) => {
    setInputValue(term);
  };
  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  };

  const handleSearch = () => {
    const trimmed = inputValue.trim();

    if (trimmed === searchTerm) return;

    setSearchTerm(trimmed);
    setSearchParams({ page: '1' });
    fetchData(trimmed, 1);
  };
  const handleSelectItem = (item: CharacterItem) => {
    const exists = selectedItems.some((i) => i.id === item.id);
    if (exists) dispatch(removeItem(item.id));
    else dispatch(addItem(item));
  };

  const getVisiblePages = () => {
    const pages = [];
    let start = Math.max(1, page - 2);
    const end = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        searchTerm={inputValue}
        onSearchTermChange={handleSearchTermChange}
        onSearch={handleSearch}
      />

      <main className="p-28 px-4 w-full flex gap-6 mx-auto relative">
        <div className={isDetailsOpen ? 'w-2/3' : 'w-full'}>
          {loading && <Spinner />}
          {error && <div className="text-red-400 text-center">{error}</div>}
          {!error && (
            <CardList
              items={results}
              selectedItems={selectedItems}
              onCardClick={(id) => {
                const params = new URLSearchParams(searchParams);
                params.set('details', String(id));
                params.set('page', String(page));
                navigate(`details?${params.toString()}`);
              }}
              onSelectItem={handleSelectItem}
            />
          )}

          {results.length > 0 && !loading && (
            <div className="flex justify-center gap-2 mt-6 items-center">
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
            </div>
          )}
          <SelectedItemsFlyout />
        </div>

        {isDetailsOpen && (
          <aside
            className={`w-1/3 rounded-xl p-2 relative h-full ${classes.mainBg} ${classes.card.textPrimary}`}
          >
            <Outlet />
          </aside>
        )}
      </main>
    </div>
  );
}
