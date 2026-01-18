import React, { Component } from 'react';

type Props = {
  searchTerm: string;
  onSearchTermChange: (term: string) => void;
  onSearch: () => void;
};

export class SearchBar extends Component<Props> {
  handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.props.onSearchTermChange(e.target.value);
  };

  render(): React.ReactNode {
    return (
      <div className="flex gap-3 items-center justify-center p-4 fixed top-0 left-0 w-full z-20 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 shadow">
        <input
          type="text"
          value={this.props.searchTerm}
          onChange={this.handleChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') this.props.onSearch();
          }}
          placeholder="Search characters..."
          className="
      w-64 sm:w-80 px-4 py-2 rounded-lg
      bg-gray-700 text-gray-100 placeholder-gray-400
      border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500
      outline-none transition-all duration-300"
        />

        <button
          onClick={this.props.onSearch}
          className="bg-cyan-700 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg shadow hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          Search
        </button>
      </div>
    );
  }
}
