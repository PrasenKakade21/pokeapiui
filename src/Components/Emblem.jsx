import { useState } from 'react';
import PokeImage from './explore/PokeImage';
import { artworkUrl, spriteUrl } from '../API/resources';

// The game logo when there is one, otherwise the three starters.
const Emblem = ({ emblem, name }) => {
  const [failed, setFailed] = useState(false);

  if (emblem.logo && !failed) {
    return <img src={emblem.logo} alt={`${emblem.games} logo`} loading="lazy" onError={() => setFailed(true)} className="h-28 w-full object-contain" />;
  }
  return (
    <div className="flex h-28 items-center justify-center" aria-label={`Starter Pokémon of ${name}`}>
      {emblem.starters.map((id, i) => (
        <PokeImage
          key={id}
          sources={[artworkUrl(id), spriteUrl(id)]}
          alt=""
          className={`object-contain drop-shadow-lg ${i === 1 ? 'z-10 h-28 w-[40%]' : 'h-20 w-[34%]'}`}
        />
      ))}
    </div>
  );
};

export default Emblem;
