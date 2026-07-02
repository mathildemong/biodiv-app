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
  const { species, status: speciesStatus } = useSpeciesNearby(coords);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => console.log('Son lancé automatiquement'))
        .catch((err) => console.error('Erreur au lancement du son:', err));
    }
  }, []);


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
    <main style={{ padding: '5rem', fontFamily: 'sans-serif', maxWidth: 480, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', lineHeight: '1.2' }}>Biodiversité autour de moi</h1>

      <audio ref={audioRef} src={forestAudio} loop />

      <button
        onClick={toggleMusic}
        aria-label={playing ? 'Couper la musique' : 'Lancer la musique'}
        className="audioButton"
      >
        {playing ? '🔊' : '🔇'}
      </button>

      <button className="buttonClass" onClick={requestLocation} disabled={status === 'loading'}>
        {status === 'loading' ? 'Localisation en cours…' : 'Me géolocaliser'}
      </button>

      <div role="status" aria-live="polite" style={{ marginTop: '1rem' }}>
       {speciesStatus === 'success' && (
  <ul style={{
    marginTop: '1rem', listStyle: 'none', padding: '1rem',
    width: '100%', maxHeight: '60vh', overflowY: 'auto',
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