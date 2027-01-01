import SunRise from '../Components/SunRise';
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { pick, useLanguage } from '../i18n/language';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchSelect from '../Components/SearchSelect';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { PageHero } from '../Components/Dex';
import useResource from '../Hooks/useResource';
import { parseRef } from '../API/resources';
import { formatName, getTypeAccent, getTypeColor } from '../Utility/Utlity';

const PAGE = 48;

// Loads its own details when it nears the screen.
const MoveCard = ({ name }) => {
  const t = useT();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const { data } = useResource(isVisible ? `move/${name}/` : null);
  const type = data?.type.name;
  const { lang } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Link ref={ref} to={`/move/${name}`} className="flex min-w-0 flex-col rounded-2xl bg-dex-screen p-2 shadow-lg transition-transform hover:-translate-y-1">
      <div className={`rounded-xl p-3 ${type ? getTypeAccent(type).tint : 'bg-dex-panel/60'}`}>
        <h3 className="min-h-12 text-base font-extrabold text-dex-ink break-words">{pick(data?.names, lang)?.name ?? formatName(name)}</h3>
        <div className="flex min-h-5 flex-wrap items-center gap-1.5">
          {data && (
            <>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase text-white ${getTypeColor(type)}`}><Name resource="type" id={type} fallback={type} /></span>
              <span className="text-xs font-semibold capitalize text-neutral-700">{data.damage_class && <Name resource="move-damage-class" id={data.damage_class.name} fallback={data.damage_class.name} />}</span>
            </>
          )}
        </div>
      </div>
      <dl className="grid grid-cols-3 pt-2 text-center">
        {[['Power', data?.power], ['Acc', data?.accuracy], ['PP', data?.pp]].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[10px] font-semibold uppercase text-neutral-500">{t(label)}</dt>
            <dd className="font-extrabold text-dex-ink">{value ?? '—'}</dd>
          </div>
        ))}
      </dl>
    </Link>
  );
};

const MovesPage = () => {
  const t = useT();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [count, setCount] = useState(PAGE);
  const all = useResource('move/?limit=100000');
  const types = useResource('type/?limit=100');
  const byType = useResource(type ? `type/${type}/` : null);

  const source = type ? byType.data?.moves : all.data?.results;
  const query = search.trim().toLowerCase().replace(/\s+/g, '-');
  const matches = (source ?? []).filter((m) => m.name.includes(query) || parseRef(m.url).id === query);
  const error = all.error || byType.error;

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
      <PageHero title="Moves">Every move, with its type, power, accuracy and PP.</PageHero>
      <div className="relative z-20 mb-6 flex flex-col gap-3 rounded-2xl bg-dex-screen p-4 sm:flex-row">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCount(PAGE);
          }}
          placeholder={t('Search moves')}
          aria-label={t('Search moves')}
          className="w-full flex-1 rounded-lg border border-transparent bg-dex-panel/60 px-4 py-3 text-dex-ink outline-none placeholder:text-neutral-500 focus:border-dex-blue"
        />
        <SearchSelect
          value={type}
          onChange={(value) => {
            setType(value);
            setCount(PAGE);
          }}
          placeholder="All Types"
          options={(types.data?.results ?? []).map((t) => ({ value: t.name, label: formatName(t.name) }))}
          alignRight
          className="sm:w-52"
        />
      </div>
      <SunRise />
      {error && <p className="on-sky text-center">{error}</p>}
      {!error && !source && <div className="flex justify-center"><LoadingSpinner message="Loading moves..." /></div>}
      {source && (
        <>
          <p className="on-sky mb-3 text-sm font-semibold">{t('{n} moves', { n: matches.length })}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {matches.slice(0, count).map((m) => <MoveCard key={m.name} name={m.name} />)}
          </div>
          {count < matches.length && (
            <button onClick={() => setCount(count + PAGE)} className="mx-auto mt-6 block rounded-full bg-dex-red px-6 py-3 font-bold text-white hover:bg-dex-red-dark">
              {t('Load more')}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default MovesPage;
