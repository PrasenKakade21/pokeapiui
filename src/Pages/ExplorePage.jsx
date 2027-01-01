import { useT } from '../i18n/translate';
import { Link } from 'react-router-dom';
import useResource from '../Hooks/useResource';
import { CATALOG, label } from '../API/resources';

const ResourceCard = ({ resource }) => {
  const t = useT();
  const { data } = useResource(resource === 'meta' ? null : `${resource}/?limit=1`);
  return (
    <Link to={`/explore/${resource}`} className="min-w-0 rounded-xl border border-dex-ink/15 bg-dex-screen p-3 transition-colors hover:border-neutral-400 hover:bg-dex-panel">
      <span className="block font-semibold capitalize text-dex-ink break-words">{t(label(resource))}</span>
      <span className="text-sm text-neutral-600">{resource === 'meta' ? t('Build info') : data ? t('{n} entries', { n: data.count }) : '…'}</span>
    </Link>
  );
};

const ExplorePage = () => {
  const t = useT();
  return (
  <div className="w-full max-w-6xl mx-auto p-4">
    <h1 className="on-sky text-3xl sm:text-5xl font-bold text-center">{t('Data Explorer')}</h1>
    <p className="on-sky mt-2 mb-6 text-center">{t('Everything PokéAPI offers, one section at a time.')}</p>
    {CATALOG.map(([group, resources]) => (
      <section key={group} className="mb-6">
        <h2 className="on-sky mb-3 text-xl font-bold">{t(group)}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {resources.map((resource) => <ResourceCard key={resource} resource={resource} />)}
        </div>
      </section>
    ))}
  </div>
  );
};

export default ExplorePage;
