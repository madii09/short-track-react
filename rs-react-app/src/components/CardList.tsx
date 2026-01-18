import { Component } from 'react';
import { type CharacterItem } from '../types/types';

interface Props {
  items: CharacterItem[];
}

export class CardList extends Component<Props> {
  render() {
    const { items } = this.props;

    return (
      <div className="grid gap-6 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="
        group
        bg-gray-800 border border-gray-700 rounded-xl overflow-hidden
        shadow-md
        transform transition-all duration-300 ease-out
        hover:-translate-y-2 hover:shadow-xl hover:border-gray-500 cursor-pointer"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
            </div>

            <div className="p-4 bg-gray-800">
              <h3 className="font-semibold text-lg text-gray-100 truncate">
                {item.name}
              </h3>
              <p className="text-sm text-gray-400">Gender: {item.gender}</p>
              <p className="text-sm text-gray-400">Species: {item.species}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
}
