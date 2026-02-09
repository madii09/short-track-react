import { useThemeClasses } from '../utils/theme';
import { useSelector, useDispatch } from 'react-redux';
import { type RootState } from '../app/store';
import { clearAll } from '../redux/selectedItems';

export function SelectedItemsFlyout() {
  const classes = useThemeClasses();
  const dispatch = useDispatch();
  const selectedItems = useSelector(
    (state: RootState) => state.selectedItems.items
  );

  if (selectedItems.length === 0) return null;

  const handleDownloadCSV = () => {
    const headers = ['Name', 'Gender', 'Species', 'Details URL'];
    const rows = selectedItems.map((i) => [
      i.name,
      i.gender,
      i.species,
      `${window.location.origin}/details?details=${i.id}`,
    ]);
    const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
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
