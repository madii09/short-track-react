'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../app/redux/selectedItems';
import type { RootState } from '../app/redux/store';
import { useLocalStorage } from '../hook/useLocalStorage';
import type { CharacterItem } from '../types/types';
import { useThemeClasses } from '../utils/theme';
import { CardList } from './CardList';
import { Header } from './Header';
import { SelectedItemsFlyout } from './SelectedItemsFlyout';

interface HomeClientProps {
  initialData: { items: CharacterItem[]; totalPages: number };
  page: number;
  search: string;
  detailsId: string | null;
}

export default function HomeClient({
  initialData,
  page,
  search,
  detailsId,
}: HomeClientProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const classes = useThemeClasses();

  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );

  const [searchTerm, setSearchTerm] = useLocalStorage('searchTerm', search);
  const [inputValue, setInputValue] = useState(searchTerm);

  const results = initialData.items;

  const handleCardClick = (id: number) => {
    router.push(`/?search=${searchTerm}&page=${page}&details=${id}`);
  };

  return (
    <>
      <Header
        searchTerm={inputValue}
        onSearchTermChange={setInputValue}
        onSearch={() => {
          setSearchTerm(inputValue);
          router.push(`/?search=${inputValue}&page=1`);
        }}
      />

      <CardList
        items={results}
        selectedItems={selectedItems}
        onCardClick={handleCardClick}
        onSelectItem={(item) => {
          const exists = selectedItems.some((i) => i.id === item.id);
          if (exists) dispatch(removeItem(item.id));
          else dispatch(addItem(item));
        }}
      />

      <SelectedItemsFlyout />
    </>
  );
}
