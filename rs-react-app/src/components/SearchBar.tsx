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
      <div className="p-4 flex gap-2 items-center justify-center bg-gray-100">
        <input
          onKeyDown={(e) => {
            if (e.key === 'Enter') this.props.onSearch();
          }}
          type="text"
          value={this.props.searchTerm}
          onChange={this.handleChange}
          className="border rounded px-3 py-1 w-64"
          placeholder="Search ..."
        />
        <button
          onClick={this.props.onSearch}
          className="bg-blue-500 text-white px-4 py-1 rounded cursor-pointer"
        >
          Search
        </button>
      </div>
    );
  }
}
