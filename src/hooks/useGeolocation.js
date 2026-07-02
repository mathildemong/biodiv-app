import { useState, useCallback, useEffect } from 'react';

/**
 * Hook de géolocalisation du navigateur.
 *
 * Retourne :
 * - coords: { latitude, longitude } | null
 * - status: 'idle' | 'loading' | 'success' | 'error'
 * - error: message d'erreur lisible (string) | null
 * - requestLocation: fonction à appeler pour (re)déclencher la demande
 *
 * On expose explicitement requestLocation plutôt que de demander
 * automatiquement la position au montage : c'est plus respectueux
 * de l'utilisateur (et plus simple à tester / accessible, car ça permet
 * de déclencher la demande depuis un vrai bouton plutôt qu'au chargement).
 */
export function useGeolocation({ autoRequest = false } = {}) {
  const [coords, setCoords] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  const requestLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('error');
      setError("La géolocalisation n'est pas supportée par ce navigateur.");
      return;
    }

    setStatus('loading');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setStatus('success');
      },
      (err) => {
        setStatus('error');
        // err.code: 1 = PERMISSION_DENIED, 2 = POSITION_UNAVAILABLE, 3 = TIMEOUT
        const messages = {
          1: 'Vous avez refusé la géolocalisation. Vous pouvez réessayer ou entrer une position manuellement.',
          2: 'Position indisponible. Vérifiez votre connexion ou réessayez.',
          3: 'La demande de localisation a expiré. Réessayez.',
        };
        setError(messages[err.code] || 'Une erreur de géolocalisation est survenue.');
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }, []);

  useEffect(() => {
    if (autoRequest) {
      requestLocation();
    }
  }, [autoRequest, requestLocation]);

  return { coords, status, error, requestLocation };
}
