import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function CharacterDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, [id]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <button onClick={() => navigate(-1)}>Close</button>
      <p>Character ID: {id}</p>
    </div>
  );
}
