import Name from '../../i18n/Name';
import { Link } from 'react-router-dom';
import PokeImage from './PokeImage';
import { emblemTitle } from '../../Utility/emblems';
import { label, parseRef, routeFor, thumbFor } from '../../API/resources';

const RefChip = ({ value }) => {
  const ref = parseRef(value.url);
  if (!ref) return <span className="capitalize">{label(value.name || '')}</span>;
  // Pokémon are translated through their species; forms past 10000 have none.
  const resource = ref.resource === 'pokemon' ? (Number(ref.id) < 10000 ? 'pokemon-species' : null) : ref.resource;
  const thumb = thumbFor(ref.resource, ref.id, value.name);
  let fallback = `${label(ref.resource)} #${ref.id}`;
  if (value.name) fallback = ref.resource === 'generation' ? emblemTitle(value.name) : label(value.name);
  return (
    <Link
      to={routeFor(ref.resource, ref.id)}
      className="inline-flex max-w-full items-center gap-1 rounded-full bg-dex-panel px-3 py-1 text-sm font-medium capitalize text-dex-red-dark hover:bg-neutral-300 hover:text-dex-ink"
    >
      {thumb && <PokeImage sources={[thumb]} alt="" className="h-7 w-7 object-contain" />}
      <span className="break-words"><Name resource={resource} id={resource && value.name ? ref.id : null} fallback={fallback} /></span>
    </Link>
  );
};

export default RefChip;
