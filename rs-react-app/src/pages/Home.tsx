import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Outlet } from 'react-router-dom';
import { SearchBar } from '../components/SearchBar';
import { CardList } from '../components/CardList';
import { Spinner } from '../components/Spinner';
import { fetchCharacters } from '../services/api';
import { type CharacterItem } from '../types/types';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<CharacterItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);

  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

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
    const savedTerm = localStorage.getItem('searchTerm') || '';
    setSearchTerm(savedTerm);
    fetchData(savedTerm, page);
  }, [page, fetchData]);

  const handleSearchTermChange = (term: string) => setSearchTerm(term);
  const handlePageChange = (newPage: number) =>
    setSearchParams({ page: String(newPage) });

  const handleSearch = () => {
    const trimmed = searchTerm.trim();

    const lastTerm = localStorage.getItem('searchTerm') || '';
    if (trimmed === lastTerm) return;

    localStorage.setItem('searchTerm', trimmed);
    setSearchParams({ page: '1' });
    fetchData(trimmed, 1);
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
      <header className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur p-4 z-10 shadow-lg">
        <SearchBar
          searchTerm={searchTerm}
          onSearchTermChange={handleSearchTermChange}
          onSearch={handleSearch}
        />
      </header>

      <main className="flex-1 pt-28 pb-24 px-4 max-w-6xl mx-auto w-full">
        {loading && <Spinner />}
        {error && <div className="text-red-400 text-center">{error}</div>}
        {!error && <CardList items={results} />}

        {results.length > 0 && !loading && (
          <div className="flex justify-center gap-2 mt-6 items-center">
            <button
              disabled={page === 1}
              onClick={() => handlePageChange(page - 1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 cursor-pointer disabled:opacity-40"
            >
              ‹
            </button>
            {getVisiblePages().map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p)}
                className={`w-10 h-10 flex items-center justify-center rounded-full transition ${p === page ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
              >
                {p}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => handlePageChange(page + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 disabled:opacity-40 cursor-pointer"
            >
              ›
            </button>
          </div>
        )}

        <Outlet />
      </main>
    </div>
  );
}
