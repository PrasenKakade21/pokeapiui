import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import PokeImage from '../Components/explore/PokeImage';
import DataFields from '../Components/explore/DataFields';
import Emblem from '../Components/Emblem';
import { emblemFor, emblemTitle, hasEmblems } from '../Utility/emblems';
import useResource from '../Hooks/useResource';
import { artworkUrl, spriteUrl, label, parseRef, routeFor, thumbFor } from '../API/resources';

const PAGE = 60;

// Evolution chains have no name, so show who is in them.
const ChainName = ({ id }) => useT()('Chain #{n}', { n: id });

const ChainCard = ({ id }) => {
  const { data } = useResource(`evolution-chain/${id}/`);
  const members = [];
  const walk = (node) => {
    members.push(node.species);
    node.evolves_to.forEach(walk);
  };
  if (data) walk(data.chain);
  return (
    <Link to={`/explore/evolution-chain/${id}`} className="min-w-0 rounded-xl border border-dex-ink/15 bg-dex-screen p-3 text-center hover:bg-dex-panel">
      <div className="flex min-h-16 flex-wrap justify-center">
        {members.map((m) => {
          const speciesId = parseRef(m.url).id;
          return <PokeImage key={m.name} sources={[spriteUrl(speciesId), artworkUrl(speciesId)]} alt={m.name} className="h-16 w-16 object-contain" />;
        })}
      </div>
      <p className="text-sm font-semibold capitalize text-dex-ink break-words">
        {members.length ? members.map((m) => label(m.name)).join(' → ') : <ChainName id={id} />}
      </p>
    </Link>
  );
};

const List = ({ resource }) => {
  const t = useT();
  const { data, error } = useResource(resource === 'meta' ? 'meta/' : `${resource}/?limit=100000`);
  const [search, setSearch] = useState('');
  const [count, setCount] = useState(PAGE);

  let body;
  if (error) body = <p className="on-sky text-center">{error}</p>;
  else if (!data) body = <div className="flex justify-center"><LoadingSpinner message={t('Loading {name}...', { name: t(label(resource)) })} /></div>;
  else if (!data.results) body = <DataFields data={data} />;
  else {
    const query = search.trim().toLowerCase().replace(/\s+/g, '-');
    const matches = data.results
      .map((entry) => ({ ...entry, id: parseRef(entry.url).id }))
      .filter((entry) => !query || entry.name?.includes(query) || entry.id === query.replace('#', ''));
    body = (
      <>
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCount(PAGE);
          }}
          placeholder={t('Search by name or number')}
          aria-label={t('Search')}
          className="mb-4 w-full rounded-lg border border-dex-ink/15 bg-dex-screen p-3 text-dex-ink outline-none focus:border-dex-blue"
        />
        <p className="on-sky mb-3 text-sm">{t('{n} of {total}', { n: matches.length, total: data.count })}</p>
        <div className={`grid gap-2 ${resource === 'evolution-chain' || hasEmblems(resource) ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'}`}>
          {matches.slice(0, count).map((entry) => {
            if (resource === 'evolution-chain') return <ChainCard key={entry.id} id={entry.id} />;
            const emblem = emblemFor(resource, entry.name);
            if (emblem) {
              return (
                <Link key={entry.url} to={routeFor(resource, entry.id)} className="min-w-0 rounded-2xl bg-dex-screen p-4 text-center shadow-lg transition-transform hover:-translate-y-1">
                  <Emblem emblem={emblem} name={entry.name} />
                  <span className="mt-2 block text-xl font-extrabold capitalize text-dex-ink break-words"><Name resource={resource} id={entry.id} fallback={emblemTitle(entry.name)} /></span>
                  <span className="block text-sm font-semibold text-neutral-600">{emblem.games}</span>
                </Link>
              );
            }
            const thumb = thumbFor(resource, entry.id, entry.name);
            return (
              <Link key={entry.url} to={routeFor(resource, entry.id)} className="flex min-w-0 items-center gap-2 rounded-lg border border-dex-ink/15 bg-dex-screen p-3 hover:border-neutral-400 hover:bg-dex-panel">
                {thumb && <PokeImage sources={[thumb]} alt="" className="h-10 w-10 shrink-0 object-contain" />}
                <span className="min-w-0 text-sm font-semibold capitalize text-dex-ink break-words">
                  {entry.name ? <Name resource={resource === 'pokemon' ? (Number(entry.id) < 10000 ? 'pokemon-species' : null) : resource} id={entry.id} fallback={label(entry.name)} /> : `#${entry.id}`}
                </span>
              </Link>
            );
          })}
        </div>
        {count < matches.length && (
          <button onClick={() => setCount(count + PAGE)} className="mx-auto mt-4 block rounded-lg bg-dex-red px-5 py-2 font-semibold text-white hover:bg-dex-red-dark">
            {t('Load more')}
          </button>
        )}
      </>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <Link to="/explore" className="on-sky mb-4 inline-flex items-center gap-2 hover:underline">
        <ArrowLeft size={20} /> {t('Data Explorer')}
      </Link>
      <h1 className="on-sky mb-4 text-3xl sm:text-5xl font-bold capitalize break-words">{t(label(resource))}</h1>
      {body}
    </div>
  );
};

const ResourceListPage = () => {
  const { resource } = useParams();
  return <List key={resource} resource={resource} />;
};

export default ResourceListPage;
