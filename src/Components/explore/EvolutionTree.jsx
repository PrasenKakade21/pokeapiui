import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import PokeImage from './PokeImage';
import { artworkUrl, spriteUrl, label, parseRef } from '../../API/resources';
import { describeEvolution } from '../../Utility/evolution';

const Stage = ({ node, current }) => {
  const id = parseRef(node.species.url)?.id;
  const active = node.species.name === current;
  return (
    <Link
      to={`/pokemon/${id}`}
      className={`flex w-28 shrink-0 flex-col items-center rounded-xl border p-2 text-center transition-colors hover:bg-neutral-300 ${active ? 'border-dex-blue bg-dex-blue/15' : 'border-dex-ink/15 bg-dex-panel/60'}`}
    >
      <PokeImage sources={[artworkUrl(id), spriteUrl(id)]} alt={node.species.name} className="h-20 w-20 object-contain" />
      <span className="mt-1 text-sm font-semibold capitalize text-dex-ink break-words"><Name resource="pokemon-species" id={id} fallback={label(node.species.name)} /></span>
    </Link>
  );
};

// How one stage becomes the next; ways to do it are separated by " / ".
const Conditions = ({ details }) => {
  const t = useT();
  const fill = (vars) =>
    vars &&
    Object.fromEntries(
      Object.entries(vars).map(([slot, v]) => [slot, Array.isArray(v) ? <Name key={slot} resource={v[0]} id={v[1]} fallback={label(v[1])} /> : v]),
    );
  return describeEvolution(details).map((parts, i) => (
    <span key={i}>
      {i > 0 && ' / '}
      {parts.map(([key, vars], j) => (
        <span key={j}>
          {j > 0 && ', '}
          {t(key, fill(vars))}
        </span>
      ))}
    </span>
  ));
};

const Branch = ({ node, current }) => {
  // With many branches (Eevee), they wrap onto several rows. One arrow into a shared box shows
  // that every one of them comes from the same Pokémon, not from the card above it.
  const wide = node.evolves_to.length > 2;
  return (
    <div className={`flex flex-col items-center gap-2 ${wide ? '' : 'md:flex-row'}`}>
      <Stage node={node} current={current} />
      {wide && <ArrowDown size={20} className="text-neutral-600" />}
      {node.evolves_to.length > 0 && (
        <div className={`flex justify-center gap-3 ${wide ? 'flex-row flex-wrap rounded-2xl border border-dex-ink/15 p-3' : 'flex-row flex-wrap md:flex-col md:flex-nowrap'}`}>
          {node.evolves_to.map((next) => (
            <div key={next.species.name} className={`flex flex-col items-center gap-2 ${wide ? '' : 'md:flex-row'}`}>
              <div className="flex w-28 flex-col items-center text-center text-xs text-neutral-600">
                {!wide && <ArrowDown size={16} className="md:hidden" />}
                {!wide && <ArrowRight size={16} className="hidden md:block" />}
                <span className="first-letter:uppercase"><Conditions details={next.evolution_details} /></span>
              </div>
              <Branch node={next} current={current} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const NoEvolution = () => useT()('This Pokémon does not evolve.');

const EvolutionTree = ({ chain, current }) =>
  chain.evolves_to.length === 0 ? (
    <div className="flex flex-col items-center gap-2">
      <Stage node={chain} current={current} />
      <p className="text-sm text-neutral-600"><NoEvolution /></p>
    </div>
  ) : (
    <div className="flex justify-center overflow-x-auto">
      <Branch node={chain} current={current} />
    </div>
  );

export default EvolutionTree;
