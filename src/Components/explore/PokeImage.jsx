import { useState } from 'react';

// Shows the first source that loads; renders nothing when none do.
const PokeImage = ({ sources, alt, className }) => {
  const [failed, setFailed] = useState([]);
  const src = sources.find((s) => s && !failed.includes(s));
  if (!src) return null;
  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed((f) => [...f, src])} />;
};

export default PokeImage;
