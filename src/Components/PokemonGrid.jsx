// A searchable grid of Pokémon sprites, used where a page lists many Pokémon.
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import PokeImage from './explore/PokeImage';
import { spriteUrl, parseRef } from '../API/resources';
import { formatName } from '../Utility/Utlity';

const PAGE = 24;

const PokemonGrid = ({ pokemon }) => {
  const t = useT();
  const [search, setSearch] = useState('');
  const [count, setCount] = useState(PAGE);
  const query = search.trim().toLowerCase().replace(/\s+/g, '-');
  const matches = pokemon.filter((p) => p.name.includes(query));

  return (
    <>
      {pokemon.length > PAGE && (
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCount(PAGE);
          }}
          placeholder={t('Search Pokémon')}
          aria-label={t('Search Pokémon')}
          className="mb-3 w-full rounded-full border border-transparent bg-dex-panel/60 px-4 py-2 text-dex-ink outline-none placeholder:text-neutral-500 focus:border-dex-blue"
        />
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2">
        {matches.slice(0, count).map((p) => {
          const id = parseRef(p.url).id;
          return (
            <Link key={p.name} to={`/pokemon/${p.name}`} className="flex min-w-0 flex-col items-center rounded-xl bg-dex-screen p-2 text-center shadow-sm hover:-translate-y-0.5 hover:shadow-md transition">
              <PokeImage sources={[spriteUrl(id)]} alt="" className="h-16 w-16 object-contain" />
              <span className="w-full text-xs font-bold text-dex-ink break-words"><Name resource="pokemon-species" id={Number(id) < 10000 ? id : null} fallback={formatName(p.name)} /></span>
            </Link>
          );
        })}
      </div>
      {matches.length === 0 && <p className="text-sm text-neutral-600">{t('No Pokémon found.')}</p>}
      {count < matches.length && (
        <button onClick={() => setCount(count + PAGE * 2)} className="mx-auto mt-3 block rounded-full bg-dex-ink px-5 py-2 text-sm font-bold text-white hover:bg-neutral-700">
          {t('Show more ({n})', { n: matches.length - count })}
        </button>
      )}
    </>
  );
};

export default PokemonGrid;
