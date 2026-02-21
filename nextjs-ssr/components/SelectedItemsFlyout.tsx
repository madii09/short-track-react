'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useThemeClasses } from '../utils/theme';
import type { RootState } from '../app/redux/store';
import { clearAll } from '../app/redux/selectedItems';

export function SelectedItemsFlyout() {
  const classes = useThemeClasses();
  const dispatch = useDispatch();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items,
  );

  if (selectedItems.length === 0) return null;

  const handleDownloadCSV = async () => {
    try {
      const res = await fetch('/api/csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedItems),
      });

      if (!res.ok) throw new Error('CSV generation failed');

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedItems.length}_items.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    }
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
        onClick={() => dispatch(clearAll())}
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
