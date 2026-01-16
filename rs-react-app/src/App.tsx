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

  fetchData = async (): Promise<void> => {
    const { searchTerm } = this.state;

    this.setState({ loading: true, error: null });

    try {
      const results = await fetchCharacters(searchTerm);
      this.setState({ results, loading: false });
    } catch (error) {
      console.error(error);
      this.setState({
        loading: false,
        error: 'Failed to load data. Please try again.',
      });
    }
  };

  handleSearchTermChange = (term: string): void => {
    this.setState({ searchTerm: term });
  };

  handleSearch = (): void => {
    const trimmed = this.state.searchTerm.trim();
    const saved = localStorage.getItem('searchTerm') || '';

    if (trimmed === saved) return;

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
      <div className="flex flex-col h-screen">
        <header className="fixed top-0 left-0 w-full bg-gray-100 border-b p-4 z-10 shadow">
          <SearchBar
            searchTerm={searchTerm}
            onSearchTermChange={this.handleSearchTermChange}
            onSearch={this.handleSearch}
          />
        </header>
        <main className="flex-1 overflow-y-auto pt-24 pb-20 p-4 bg-gray-50">
          {loading && <Spinner />}

          {error ? (
            <div className="text-red-600 text-center">{error}</div>
          ) : (
            <CardList items={results} />
          )}
        </main>
        <footer className="fixed bottom-0 left-0 w-full bg-gray-100 border-t p-4 flex justify-center shadow">
          <button
            onClick={this.triggerError}
            className="bg-amber-900 text-white px-6 py-2 rounded hover:bg-amber-700 transition"
          >
            Test Error
          </button>
        </footer>
      </div>
    );
  }
}
