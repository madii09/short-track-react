import { useEffect, useState, useCallback } from 'react';
import { CardList } from './components/CardList';
import { SearchBar } from './components/SearchBar';
import { Spinner } from './components/Spinner';
import { fetchCharacters } from './services/api';
import { type CharacterItem } from './types/types';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<CharacterItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const savedTerm = localStorage.getItem('searchTerm') || '';
    setSearchTerm(savedTerm);

    fetchData(savedTerm);
  }, []);

  const fetchData = useCallback(async (term: string) => {
    setLoading(true);
    setError(null);

    try {
      const trimmedTerm = term.trim();

      const results = await fetchCharacters(trimmedTerm);

      if (results.length === 0) {
        setResults([]);
        if (trimmedTerm) {
          setError(`No results found for '${trimmedTerm}'`);
        }
      } else {
        setResults(results);
        setError(null);
      }
    } catch {
      setResults([]);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearchTermChange = (term: string) => {
    setSearchTerm(term);
  };

  const handleSearch = () => {
    const trimmed = searchTerm.trim();
    const lastSearch = localStorage.getItem('searchTerm') || '';

    if (trimmed === lastSearch) return;

    localStorage.setItem('searchTerm', trimmed);
    fetchData(trimmed);
  };

  const triggerError = () => {
    setShowError(true);
  };

  if (showError) {
    throw new Error('Test error for ErrorBoundary');
  }

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100">
      <header className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur p-4 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <SearchBar
            searchTerm={searchTerm}
            onSearchTermChange={handleSearchTermChange}
            onSearch={handleSearch}
          />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pt-28 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          {loading && <Spinner />}

          {error ? (
            <div className="text-red-400 text-center font-medium">{error}</div>
          ) : (
            <CardList items={results} />
          )}
        </div>
      </main>

      <button
        onClick={triggerError}
        className="fixed bottom-6 right-6 bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 cursor-pointer"
      >
        Test Error
      </button>
    </div>
  );
}
