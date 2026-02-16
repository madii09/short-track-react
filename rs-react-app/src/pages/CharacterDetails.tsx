import { useSearchParams } from 'react-router-dom';
import { Spinner } from '../components/Spinner';
import { useThemeClasses } from '../utils/theme';
import { useGetCharacterByIdQuery } from '../redux/services/charactersApi';
import { skipToken } from '@reduxjs/toolkit/query';

export function CharacterDetails() {
  const [searchParams, setSearchParams] = useSearchParams();
  const detailsId = searchParams.get('details');
  const classes = useThemeClasses();

  const { data, isLoading, isFetching, error } = useGetCharacterByIdQuery(
    detailsId ?? skipToken
  );

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('details');
    setSearchParams(params);
  };

  if (!detailsId) return null;

  return (
    <div
      className={`relative min-w-60 rounded p-4 ${classes.card.bg} ${classes.card.textPrimary}`}
    >
      <button
        onClick={handleClose}
        className={`absolute top-2 right-2 cursor-pointer text-2xl ${classes.card.textSecondary} hover:${classes.card.textPrimary}`}
        aria-label="Close details"
      >
        ✕
      </button>

      {isLoading && <Spinner />}
      {data && isFetching && !isLoading && <p>Refreshing…</p>}
      {error && (
        <p className="text-red-400 text-center">
          Failed to load character details.
        </p>
      )}

      {data && !isLoading && !error && (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold">{data.name}</h2>

          <img
            src={data.image}
            alt={data.name}
            className="w-full h-100 object-cover rounded"
          />

          <p>Status: {data.status}</p>
          <p>Species: {data.species}</p>
          <p>Gender: {data.gender}</p>
          <p>Origin: {data.origin.name}</p>
          <p>Location: {data.location.name}</p>
        </div>
      )}
    </div>
  );
}
