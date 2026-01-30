import React from 'react';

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
    <div className="flex gap-3 items-center justify-center p-4 fixed top-0 left-0 w-full z-20 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 shadow">
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Search characters..."
        className="
          w-64 sm:w-80 px-4 py-2 rounded-lg
          bg-gray-700 text-gray-100 placeholder-gray-400
          border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500
          outline-none transition-all duration-300"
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
