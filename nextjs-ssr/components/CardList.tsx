'use client';

import { useThemeClasses } from '../utils/theme';
import type { CharacterItem } from '../types/types';
import Image from 'next/image';

interface Props {
  items: CharacterItem[];
  selectedItems?: CharacterItem[];
  onCardClick: (id: number) => void;
  onSelectItem?: (item: CharacterItem) => void;
}

export function CardList({
  items,
  selectedItems = [],
  onCardClick,
  onSelectItem,
}: Props) {
  const classes = useThemeClasses();

  return (
    <div className='grid gap-6 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
      {items.map((item: CharacterItem) => {
        const isSelected = selectedItems.some(
          (i: CharacterItem) => i.id === item.id,
        );

        return (
          <div
            key={item.id}
            onClick={() => {
              console.log('Card clicked:', item.id);
              onCardClick(item.id);
            }}
            className={`group ${classes.card.bg} border rounded-xl overflow-hidden shadow-md transform transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl ${classes.card.hoverBorder} cursor-pointer relative`}
          >
            <div className='absolute top-2 left-2 z-10'>
              <input
                type='checkbox'
                checked={isSelected}
                onClick={(e) => e.stopPropagation()}
                onChange={() => onSelectItem?.(item)}
                className='w-4 h-4 cursor-pointer border border-gray-400 rounded opacity-70 hover:opacity-100 accent-cyan-600'
              />
            </div>

            <div className='relative h-64 overflow-hidden w-full'>
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                className='object-cover transition-transform duration-500 group-hover:scale-105'
              />
              <div
                className={`absolute inset-0 transition ${classes.card.overlayHover} group-hover:${classes.card.overlayHover}`}
              />
            </div>

            <div className={`p-4 ${classes.card.bodyBg}`}>
              <h3
                className={`font-semibold text-lg truncate ${classes.card.textPrimary}`}
              >
                {item.name}
              </h3>
              <p className={`text-sm ${classes.card.textSecondary}`}>
                Gender: {item.gender}
              </p>
              <p className={`text-sm ${classes.card.textSecondary}`}>
                Species: {item.species}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
