import { useT } from '../i18n/translate';
import { translatedName, useLanguage } from '../i18n/language';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import DataFields from '../Components/explore/DataFields';
import Emblem from '../Components/Emblem';
import { emblemFor, emblemTitle } from '../Utility/emblems';
import useResource from '../Hooks/useResource';
import { englishName, label, routeFor } from '../API/resources';

const ResourceDetailPage = () => {
  const t = useT();
  const { resource, id } = useParams();
  const navigate = useNavigate();
  const { data, error } = useResource(`${resource}/${id}/`);
  const { lang } = useLanguage();
  const translated = translatedName(data?.names, lang);
  const dedicated = routeFor(resource, data?.id ?? id);

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="on-sky mb-4 flex flex-wrap justify-between gap-2 font-semibold">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 hover:underline">
          <ArrowLeft size={20} /> {t('Back')}
        </button>
        <Link to={`/explore/${resource}`} className="capitalize hover:underline">{t('All {name}', { name: t(label(resource)) })}</Link>
      </div>
      {error && <p className="on-sky text-center">{error}</p>}
      {!error && !data && <div className="flex justify-center"><LoadingSpinner message="Loading..." /></div>}
      {data && (
        <main className="rounded-2xl border border-dex-ink/15 bg-dex-screen p-3 sm:p-6 shadow-2xl">
          <header className="mb-6 text-center">
            {emblemFor(resource, data.name) && (
              <div className="mx-auto mb-3 max-w-xs">
                <Emblem key={data.name} emblem={emblemFor(resource, data.name)} name={data.name} />
              </div>
            )}
            <p className="text-sm font-semibold uppercase text-dex-red-dark">{t(label(resource))} #{data.id}</p>
            <h1 className="text-3xl sm:text-5xl font-bold capitalize text-dex-ink break-words">
              {translated ?? (resource === 'generation' ? emblemTitle(data.name) : englishName(data) || (data.name ? label(data.name) : `#${data.id}`))}
            </h1>
            {!dedicated.startsWith('/explore') && (
              <Link to={dedicated} className="mt-2 inline-block text-sm text-dex-red-dark underline hover:underline">{t('Open the main page')}</Link>
            )}
          </header>
          <DataFields key={`${resource}/${id}`} data={data} />
        </main>
      )}
    </div>
  );
};

export default ResourceDetailPage;
