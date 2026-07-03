import { useRef, useState, useEffect } from 'react';
import { useGeolocation } from './hooks/useGeolocation';
import './App.scss';
import { useSpeciesNearby } from './hooks/useSpeciesNearby';
import { useWikiImage } from './hooks/useWikiImages';
import { SpeciesItem } from './components/SpeciesItem';



const forestAudio = new URL('./assets/forest.mp3', import.meta.url).href;

function App() {
  const { coords, status, error, requestLocation } = useGeolocation();
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [isWaiting, setIsWaiting] = useState(false);
  const { species, status: speciesStatus } = useSpeciesNearby(coords);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => console.log('Son lancé automatiquement'))
        .catch((err) => console.error('Erreur au lancement du son:', err));
    }
  }, []);

  const handleLocationClick = () => {
    if (isWaiting) {
      // Si on était déjà en attente, revenir à l'état initial
      setIsWaiting(false);
    } else {
      // Sinon, passer en attente et demander la localisation
      setIsWaiting(true);
      requestLocation();
    }
  };


  const toggleMusic = () => {
     console.log('audio ref:', audioRef.current);
  console.log('src:', forestAudio);
  
  if (playing) {
    audioRef.current.pause();
  } else {
    audioRef.current.play()
      .then(() => console.log('lecture lancée'))
      .catch((err) => console.error('erreur audio:', err));
  }
  setPlaying(!playing);
  };

  return (
    <main style={{ padding: 'clamp(1rem, 5vw, 5rem)', fontFamily: 'sans-serif', maxWidth: '95vw', width: 480, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', lineHeight: '1.2', fontSize: 'clamp(1.5rem, 8vw, 2.5rem)', marginTop: '3rem' }}>Biodiversité autour de moi</h1>

      <audio ref={audioRef} src={forestAudio} loop />

      <button
        onClick={toggleMusic}
        aria-label={playing ? 'Couper la musique' : 'Lancer la musique'}
        className="audioButton"
      >
        {playing ? '🔊' : '🔇'}
      </button>

      <button className="buttonClass" onClick={handleLocationClick} disabled={isWaiting && status === 'loading'} style={{ width: 'clamp(260px, 95vw, 340px)', height: 'clamp(70px, 16vw, 85px)', margin: 'clamp(2rem, 10vw, 4.375rem)' }}>
        {isWaiting ? 'Localisation en cours…' : 'Me géolocaliser'}
      </button>

      <div role="status" aria-live="polite" style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', width: '100%', boxSizing: 'border-box', padding: '0 clamp(0.5rem, 5vw, 1rem)' }}>
       {speciesStatus === 'success' && (
  <ul style={{
    marginTop: '1rem', listStyle: 'none', padding: '1rem',
    width: '100%', maxWidth: '480px', maxHeight: 'clamp(300px, 60vh, 500px)', overflowY: 'auto',
    background: 'rgba(255,255,255,0.15)', borderRadius: '12px',
    backdropFilter: 'blur(6px)',
  }}>
    {species.map((s) => (
      <SpeciesItem key={s.key} species={s} />
    ))}
  </ul>
)}
      </div>
    </main>
  );
}

export default App;