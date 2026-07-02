import { useGeolocation } from './hooks/useGeolocation';

function App() {
  const { coords, status, error, requestLocation } = useGeolocation();

  return (
    <main style={{ padding: '5rem', fontFamily: 'sans-serif', maxWidth: 480, justifyContent: 'center', margin: '0 auto',  }}>
      <h1 style={{ textAlign: 'center', lineHeight: '1.2' }}>Biodiversité autour de moi</h1>

      <button style={{ display: 'block', margin: '5rem auto', padding: '2.75rem 2.75rem', fontSize: '1.25rem' }} onClick={requestLocation} disabled={status === 'loading'}>
        {status === 'loading' ? 'Localisation en cours…' : 'Me géolocaliser'}
      </button>

      {/* aria-live pour que les lecteurs d'écran annoncent le changement d'état */}
      <div role="status" aria-live="polite" style={{ marginTop: '1rem' }}>
        {status === 'success' && coords && (
          <p>
            Position trouvée : {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
          </p>
        )}
        {status === 'error' && (
          <p role="alert" style={{ color: '#b00020' }}>
            {error}
          </p>
        )}
      </div>
    </main>
  );
}

export default App;
