import { Component } from 'react';
import { type CharacterItem } from '../types/types';

interface Props {
  items: CharacterItem[];
}

export class CardList extends Component<Props> {
  render() {
    const { items } = this.props;

    if (items.length === 0) {
      return (
        <div className="text-center text-gray-500 mt-10">No results found</div>
      );
    }

    return (
      <div className="grid gap-6 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition h-95 flex flex-col overflow-hidden"
          >
            <div className="flex-1 min-h-0">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-4 border-t bg-white h-[110px]">
              <h3 className="font-semibold text-lg truncate">{item.name}</h3>
              <p className="text-sm text-gray-600">Gender: {item.gender}</p>
              <p className="text-sm text-gray-600">Species: {item.species}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
