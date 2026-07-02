import { useState, useEffect } from 'react';

export function useSpeciesNearby(coords) {
  const [species, setSpecies] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!coords) return;

    const { latitude, longitude } = coords;
    setStatus('loading');
    setError(null);

    fetch(
      `https://api.gbif.org/v1/occurrence/search?geoDistance=${latitude},${longitude},10km&limit=20&hasCoordinate=true`
    )
      .then((res) => res.json())
      .then((data) => {
   console.log('noms:', data.results.map(s => s.scientificName));
  setSpecies(data.results);
  setStatus('success');
})
      .catch(() => {
        setError('Impossible de récupérer les espèces.');
        setStatus('error');
      });
  }, [coords]);

  return { species, status, error };
}