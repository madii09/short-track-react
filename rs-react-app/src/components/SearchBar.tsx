import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
};

export function SearchBar({ searchTerm, onSearchTermChange, onSearch }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchTermChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="flex gap-2 items-center justify-center w-full relative">
      <Link
        to="/about"
        className="text-cyan-400 hover:text-cyan-200 font-medium transition mr-9"
      >
        About
      </Link>

      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Search characters..."
        className="w-64 sm:w-80 px-4 py-2 rounded-lg bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all duration-300"
      />

      <button
        onClick={onSearch}
        className="bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg shadow hover:shadow-md transition-all duration-300 cursor-pointer"
      >
        Search
      </button>
    </div>
  );
}
