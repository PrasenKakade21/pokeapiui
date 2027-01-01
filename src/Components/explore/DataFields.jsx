// Renders any PokéAPI object visually, so no field is left out.
import { useT } from '../../i18n/translate';
import { pickAll, useLanguage } from '../../i18n/language';
import { useState } from 'react';
import RefChip from './RefChip';
import EvolutionTree from './EvolutionTree';
import { label } from '../../API/resources';

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isRef = (v) => isObject(v) && typeof v.url === 'string' && Object.keys(v).every((k) => k === 'url' || k === 'name');
const isScalar = (v) => ['string', 'number', 'boolean'].includes(typeof v);
const isEmpty = (v) => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0);
const isApiUrl = (v) => typeof v === 'string' && /^(https?:\/\/|\/api\/)/.test(v);
const isLocalized = (v) => Array.isArray(v) && v.length > 0 && v[0]?.language && !isRef(v[0]);
const isFlatRow = (row) => isObject(row) && !isRef(row) && Object.values(row).every((v) => v === null || isScalar(v) || isRef(v));

const ShowMore = ({ items, limit, children }) => {
  const t = useT();
  const [all, setAll] = useState(false);
  return (
    <>
      {children(all ? items : items.slice(0, limit))}
      {items.length > limit && (
        <button onClick={() => setAll(!all)} className="mt-3 rounded-lg bg-dex-red px-3 py-1 text-sm font-semibold text-white hover:bg-dex-red-dark">
          {all ? t('Show less') : t('Show all {n}', { n: items.length })}
        </button>
      )}
    </>
  );
};

const Value = ({ value }) => {
  const t = useT();
  if (isRef(value)) return <RefChip value={value} />;
  if (typeof value === 'boolean') return <span className={value ? 'text-green-700' : 'text-neutral-600'}>{value ? t('Yes') : t('No')}</span>;
  if (value === null || value === undefined || value === '') return <span className="text-neutral-500">—</span>;
  return <span className="break-words">{String(value)}</span>;
};

const Collapsible = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-w-0">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="text-left text-sm font-semibold capitalize text-dex-red-dark hover:text-dex-red-dark">
        {open ? '▾' : '▸'} {title}
      </button>
      {open && <div className="mt-2">{children}</div>}
    </div>
  );
};

// Rows of simple values, with a bar behind each number so sizes can be compared.
const Table = ({ rows }) => {
  const t = useT();
  const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  const max = Object.fromEntries(columns.map((c) => [c, Math.max(0, ...rows.map((r) => (typeof r[c] === 'number' ? r[c] : 0)))]));
  return (
    <ShowMore items={rows} limit={12}>
      {(shown) => (
        <div className="overflow-x-auto rounded-lg bg-dex-panel/60">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c} className="p-2 font-semibold capitalize text-neutral-600">{t(label(c))}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((row, i) => (
                <tr key={i} className="border-t border-dex-ink/10 text-dex-ink">
                  {columns.map((c) => (
                    <td key={c} className="p-2 align-middle">
                      <Value value={row[c]} />
                      {typeof row[c] === 'number' && row[c] > 0 && max[c] > 0 && (
                        <div className="mt-1 h-1 rounded bg-dex-blue/60" style={{ width: `${(row[c] / max[c]) * 100}%` }} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ShowMore>
  );
};

// English entries only, with identical texts merged and their games listed together.
const Localized = ({ entries, chance }) => {
  const { lang } = useLanguage();
  const english = pickAll(entries, lang);
  const grouped = new Map();
  (english.length ? english : entries.slice(0, 1)).forEach((entry) => {
    const texts = Object.entries(entry).filter(([k, v]) => k !== 'language' && typeof v === 'string');
    const key = JSON.stringify(texts);
    if (!grouped.has(key)) grouped.set(key, { texts, tags: [] });
    Object.entries(entry).forEach(([k, v]) => {
      if (k !== 'language' && isRef(v)) grouped.get(key).tags.push(v);
    });
  });
  return (
    <ShowMore items={[...grouped.values()]} limit={4}>
      {(shown) => (
        <div className="space-y-2">
          {shown.map((group, i) => (
            <div key={i} className="rounded-lg bg-dex-panel/60 p-3">
              {group.texts.map(([k, v]) => (
                <p key={k} className="text-sm leading-relaxed text-dex-ink break-words">
                  {v.replace(/\$effect_chance/g, chance ?? '').replace(/[\n\f]/g, ' ')}
                </p>
              ))}
              {group.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {group.tags.map((tag) => <RefChip key={tag.url} value={tag} />)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </ShowMore>
  );
};

const collectImages = (node, path = []) => {
  if (typeof node === 'string') return [{ url: node, name: path.map(label).join(' / ') }];
  if (!isObject(node)) return [];
  return Object.entries(node).flatMap(([k, v]) => collectImages(v, [...path, k]));
};

const Images = ({ sprites }) => {
  const t = useT();
  const images = collectImages(sprites);
  if (!images.length) return <p className="text-sm text-neutral-600">{t('No images.')}</p>;
  return (
    <ShowMore items={images} limit={12}>
      {(shown) => (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))] gap-2">
          {shown.map((image) => (
            <a key={image.name + image.url} href={image.url} target="_blank" rel="noreferrer" className="flex flex-col items-center rounded-lg bg-dex-panel/60 p-2 text-center hover:bg-neutral-300">
              <img src={image.url} alt={image.name} loading="lazy" className="h-16 w-full object-contain" />
              <span className="mt-1 text-[11px] capitalize text-neutral-600 break-words">{image.name}</span>
            </a>
          ))}
        </div>
      )}
    </ShowMore>
  );
};

const ArrayValue = ({ items, nested }) => {
  if (items.every(isRef)) {
    return (
      <ShowMore items={items} limit={nested ? 8 : 40}>
        {(shown) => (
          <div className="flex flex-wrap gap-2">
            {shown.map((item) => <RefChip key={item.url} value={item} />)}
          </div>
        )}
      </ShowMore>
    );
  }
  if (items.every(isScalar)) return <p className="text-sm text-dex-ink break-words">{items.join(', ')}</p>;
  if (items.every(isFlatRow)) return <Table rows={items} />;
  return (
    <ShowMore items={items} limit={nested ? 4 : 12}>
      {(shown) => (
        <div className={`grid gap-3 ${nested ? '' : 'md:grid-cols-2'}`}>
          {shown.map((item, i) => (
            <div key={i} className="min-w-0 rounded-lg border border-dex-ink/15 bg-dex-panel/60 p-3">
              <DataFields data={item} nested />
            </div>
          ))}
        </div>
      )}
    </ShowMore>
  );
};

const Section = ({ title, children }) => (
  <section className="min-w-0">
    <h3 className="mb-2 text-lg font-bold capitalize text-dex-ink">{title}</h3>
    {children}
  </section>
);

const DataFields = ({ data, omit = [], nested = false, current }) => {
  const t = useT();
  const entries = Object.entries(data).filter(([k, v]) => !omit.includes(k) && !isEmpty(v) && !isApiUrl(v));
  const simple = entries.filter(([k, v]) => (isScalar(v) || isRef(v)) && (nested || (k !== 'id' && k !== 'name')));
  const names = entries.find(([k, v]) => k === 'names' && isLocalized(v))?.[1];
  const rest = entries.filter(([k, v]) => !isScalar(v) && !isRef(v) && k !== 'names');

  const block = (key, value) => {
    if (key === 'chain') return <EvolutionTree chain={value} current={current} />;
    if (key === 'sprites') return <Images sprites={value} />;
    if (key === 'cries') {
      return Object.entries(value).filter(([, url]) => url).map(([k, url]) => (
        <div key={k} className="mb-2">
          <p className="mb-1 text-xs capitalize text-neutral-600">{t(label(k))}</p>
          <audio controls preload="none" src={url} className="w-full max-w-sm" />
        </div>
      ));
    }
    if (isLocalized(value)) return <Localized entries={value} chance={data.effect_chance} />;
    if (Array.isArray(value)) return <ArrayValue items={value} nested={nested} />;
    return <DataFields data={value} nested />;
  };

  return (
    <div className={nested ? 'space-y-3' : 'space-y-6'}>
      {simple.length > 0 && (
        <dl className={`grid gap-2 ${nested ? 'grid-cols-[repeat(auto-fill,minmax(7rem,1fr))]' : 'grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]'}`}>
          {simple.map(([k, v]) => (
            <div key={k} className="min-w-0 rounded-lg bg-dex-panel/60 p-3">
              <dt className="text-xs font-semibold uppercase text-neutral-600">{t(label(k))}</dt>
              <dd className="mt-1 font-bold text-dex-ink break-words"><Value value={v} /></dd>
            </div>
          ))}
        </dl>
      )}
      {rest.map(([k, v]) =>
        nested && Array.isArray(v) && !v.every(isRef) ? (
          <Collapsible key={k} title={`${t(label(k))} (${v.length})`}>{block(k, v)}</Collapsible>
        ) : (
          <Section key={k} title={Array.isArray(v) ? `${t(label(k))} (${isLocalized(v) ? t('by game') : v.length})` : t(label(k))}>
            {block(k, v)}
          </Section>
        ),
      )}
      {names && (
        <Collapsible title={t('Names in other languages')}>
          <Table rows={names.map((n) => ({ language: n.language, name: n.name }))} />
        </Collapsible>
      )}
    </div>
  );
};

export default DataFields;
