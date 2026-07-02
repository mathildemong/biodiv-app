import { useState, useEffect } from 'react';

export function useWikiImage(scientificName) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (!scientificName) return;

    const clean = scientificName
      .replace(/\(.*?\)/g, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .join(' ');

    console.log('nom nettoyé:', clean); // <-- ajoute ça pour vérifier

    fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(clean)}&prop=pageimages&format=json&pithumbsize=200&origin=*`)
      .then((res) => res.json())
      .then((data) => {
        const pages = data.query.pages;
        const page = Object.values(pages)[0];
        console.log('wikimedia pour', clean, ':', page?.thumbnail?.source);
        if (page?.thumbnail?.source) {
          setImage(page.thumbnail.source);
        }
      })
      .catch(() => null);
  }, [scientificName]);

  return image;
}