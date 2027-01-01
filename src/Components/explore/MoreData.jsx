// The fields a hand-made page does not already show.
import { useT } from '../../i18n/translate';
import { Link } from 'react-router-dom';
import DataFields from './DataFields';
import useResource from '../../Hooks/useResource';

const MoreData = ({ resource, id, omit = [] }) => {
  const t = useT();
  const { data, error } = useResource(`${resource}/${String(id).toLowerCase()}/`);
  if (error) return <p className="mt-6 text-sm text-dex-red-dark">{error}</p>;
  if (!data) return null;
  return (
    <section className="mt-6 rounded-xl bg-white/80 p-3 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-bold text-dex-ink">{t('More details')}</h2>
        <Link to={`/explore/${resource}`} className="text-sm text-dex-red-dark hover:text-dex-red-dark">{t('Browse all')}</Link>
      </div>
      <DataFields key={`${resource}/${id}`} data={data} omit={omit} />
    </section>
  );
};

export default MoreData;
