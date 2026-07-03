import { useWikiImage } from '../hooks/useWikiImages';

export function SpeciesItem({ species }) {
  const image = useWikiImage(species.scientificName);

  const clean = species.scientificName
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join('_');

  const wikiUrl = `https://fr.wikipedia.org/wiki/${clean}`;

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(0.5rem, 3vw, 1rem)',
      marginBottom: '1rem',
      paddingBottom: '1rem',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
      color: 'white',
      textAlign: 'left',
    }}>
      <a href={wikiUrl} target="_blank" rel="noreferrer" style={{ flexShrink: 0 }}>
        {image ? (
          <img
            src={image}
            alt={species.species || species.scientificName}
            style={{ width: 'clamp(48px, 12vw, 64px)', height: 'clamp(48px, 12vw, 64px)', objectFit: 'cover', borderRadius: '8px' }}
          />
        ) : (
          <div style={{
            width: 'clamp(48px, 12vw, 64px)', height: 'clamp(48px, 12vw, 64px)', borderRadius: '8px',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem',
          }}>🌿</div>
        )}
      </a>

      <div style={{ minWidth: 0, flex: 1 }}>
        
          <a href={wikiUrl}
          target="_blank"
          rel="noreferrer"
          style={{ color: 'white', textDecoration: 'underline', fontWeight: 'bold', display: 'block', marginBottom: '0.25rem', fontSize: 'clamp(0.9rem, 3vw, 1rem)', wordBreak: 'break-word' }}
        >
          {species.species || species.scientificName}
        </a>
        <span style={{ fontSize: 'clamp(0.75rem, 2.5vw, 0.85rem)', opacity: 0.8, display: 'block', wordBreak: 'break-word' }}>
          {species.kingdom} {species.family ? `· ${species.family}` : ''}
        </span>
      </div>
    </li>
  );
}