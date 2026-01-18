import React, { Component } from 'react';
import { CardList } from './components/CardList';
import { SearchBar } from './components/SearchBar';
import { Spinner } from './components/Spinner';
import { fetchCharacters } from './services/api';
import { type CharacterItem } from './types/types';

type Props = Record<string, never>;

interface State {
  searchTerm: string;
  results: CharacterItem[];
  loading: boolean;
  error: string | null;
  showError: boolean;
}

export default class App extends Component<Props, State> {
  state: State = {
    searchTerm: localStorage.getItem('searchTerm') || '',
    results: [],
    loading: false,
    error: null,
    showError: false,
  };

  componentDidMount(): void {
    this.fetchData();
  }

  setError = (message: string) => {
    this.setState({ results: [], loading: false, error: message });
  };
  saveSearchTerm = (term: string) => localStorage.setItem('searchTerm', term);

  fetchData = async (): Promise<void> => {
    const { searchTerm } = this.state;
    this.setState({ loading: true, error: null });

    try {
      const results = await fetchCharacters(searchTerm);
      if (results.length === 0) {
        this.setError(`No results found for '${searchTerm}'`);
      } else {
        this.setState({ results, loading: false, error: null });
      }
    } catch {
      this.setError('Failed to load data. Please try again.');
    }
  };

  handleSearchTermChange = (term: string): void => {
    this.setState({ searchTerm: term });
  };

  handleSearch = (): void => {
    const trimmed = this.state.searchTerm.trim();
    const lastSearch = localStorage.getItem('searchTerm') || '';
    if (trimmed === lastSearch) return;
    localStorage.setItem('searchTerm', trimmed);
    this.setState({ searchTerm: trimmed }, this.fetchData);
  };

  triggerError = (): void => {
    this.setState({ showError: true });
  };

  render(): React.ReactNode {
    if (this.state.showError) {
      throw new Error('Test error for ErrorBoundary');
    }

    const { searchTerm, results, loading, error } = this.state;

    return (
      <div className="flex flex-col min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-gray-100">
        <header className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur  p-4 z-10 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <SearchBar
              searchTerm={searchTerm}
              onSearchTermChange={this.handleSearchTermChange}
              onSearch={this.handleSearch}
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto pt-28 pb-24 px-4">
          <div className="max-w-6xl mx-auto">
            {loading && <Spinner />}

            {error ? (
              <div className="text-red-400 text-center font-medium">
                {error}
              </div>
            ) : (
              <CardList items={results} />
            )}
          </div>
        </main>

        <button
          onClick={this.triggerError}
          className="fixed bottom-6 right-6 bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 cursor-pointer"
        >
          Test Error
        </button>
      </div>
    );
  }
}
