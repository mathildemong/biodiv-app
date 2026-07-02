import { useWikiImage } from '../hooks/useWikiImages';

export function SpeciesItem({ species }) {
  const image = useWikiImage(species.scientificName);

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1rem',
      paddingBottom: '1rem',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      color: 'white',
      textAlign: 'left',
    }}>
      {image ? (
        <img
          src={image}
          alt={species.species || species.scientificName}
          style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
        />
      ) : (
        <div style={{
          width: 64, height: 64, borderRadius: '8px',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem', flexShrink: 0,
        }}>🌿</div>
      )}
      <div>
        <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
          {species.species || species.scientificName}
        </strong>
        <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>
          {species.kingdom} {species.family ? `· ${species.family}` : ''}
        </span>
      </div>
    </li>
  );
}