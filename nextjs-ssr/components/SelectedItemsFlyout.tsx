'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useThemeClasses } from '@/utils/theme';
import type { RootState } from '@/redux/store';
import { clearItems } from '@/redux/selectedItems';

export default function SelectedItemsFlyout() {
  const classes = useThemeClasses();
  const dispatch = useDispatch();

  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );

  if (selectedItems.length === 0) return null;

  const handleDownloadCSV = async () => {
    const res = await fetch('/api/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: selectedItems }),
    });

    if (!res.ok) return;

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedItems.length}_items.csv`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`
        fixed bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg flex items-center gap-4 shadow-lg z-50
        ${classes.card.bg} ${classes.card.textPrimary}
      `}
    >
      <span>{selectedItems.length} selected</span>

      <button
        onClick={() => dispatch(clearItems())}
        className={`px-3 py-1 rounded cursor-pointer hover:${classes.card.hoverBorder} ${classes.card.textPrimary} ${classes.card.bodyBg}`}
      >
        Unselect all
      </button>

      <button
        onClick={handleDownloadCSV}
        className={`px-3 py-1 rounded cursor-pointer hover:${classes.card.hoverBorder} ${classes.card.textPrimary} ${classes.card.bodyBg}`}
      >
        Download
      </button>
    </div>
  );
}
