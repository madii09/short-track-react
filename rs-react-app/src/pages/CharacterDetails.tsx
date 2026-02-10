import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Spinner } from '../components/Spinner';
import { fetchCharacterById } from '../services/api';
import type { CharacterDetails as CharacterDetailsType } from '../types/types';
import { useThemeClasses } from '../utils/theme';

export function CharacterDetails() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const detailsId = searchParams.get('details');

  const [data, setData] = useState<CharacterDetailsType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const classes = useThemeClasses();

  useEffect(() => {
    if (!detailsId) return;

    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const character = await fetchCharacterById(detailsId);
        if (isMounted) setData(character);
      } catch {
        if (isMounted) {
          setError('Failed to load character details.');
          setData(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [detailsId]);

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('details');
    setSearchParams(params);
    navigate('..');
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

      {loading && <Spinner />}
      {error && !loading && <p className="text-red-400 text-center">{error}</p>}

      {data && !loading && !error && (
        <div className="flex flex-col gap-4">
          <h2 className={`text-xl font-bold ${classes.card.textPrimary}`}>
            {data.name}
          </h2>
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-100 object-cover rounded"
          />
          <p className={classes.card.textSecondary}>Status: {data.status}</p>
          <p className={classes.card.textSecondary}>Species: {data.species}</p>
          <p className={classes.card.textSecondary}>Gender: {data.gender}</p>
          <p className={classes.card.textSecondary}>
            Origin: {data.origin.name}
          </p>
          <p className={classes.card.textSecondary}>
            Location: {data.location.name}
          </p>
        </div>
      )}
    </div>
  );
}
