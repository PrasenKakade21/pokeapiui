// A Pokémon tile on the home page. Art and types load when it nears the screen.
import { useLocalName } from '../i18n/language';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TypeChips from './TypeChips';
import useResource from '../Hooks/useResource';
import { artworkUrl } from '../API/resources';
import { formatName, getTypeAccent } from '../Utility/Utlity';

const DexCard = ({ pokemon }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const id = pokemon.url.split('/').at(-2);
  const { data } = useResource(isVisible ? `pokemon/${id}/` : null);
  // Forms past 10000 have no species of their own, so they keep their English name.
  const name = useLocalName('pokemon-species', Number(id) < 10000 ? id : null, formatName(pokemon.name));
  const accent = data ? getTypeAccent(data.types[0].type.name) : null;

  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={ref}
      to={`/pokemon/${pokemon.name}`}
      className="group flex min-w-0 flex-col rounded-2xl bg-dex-screen p-2 shadow-lg transition-transform duration-200 hover:-translate-y-1"
    >
      <div className={`relative flex aspect-square items-center justify-center rounded-xl ${accent?.tint ?? 'bg-dex-panel/60'}`}>
        <span className="absolute left-2 top-1 text-xs font-bold text-neutral-700">#{id.padStart(4, '0')}</span>
        {isVisible && (
          <img src={artworkUrl(id)} alt={pokemon.name} className="h-4/5 w-4/5 object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
        )}
      </div>
      <h3 className="mt-2 truncate text-center text-base sm:text-lg font-extrabold text-dex-ink">{name}</h3>
      <div className="mt-1 mb-1 min-h-5">{data && <TypeChips types={data.types} />}</div>
    </Link>
  );
};

export default DexCard;
