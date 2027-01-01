// Evolution, forms, matchups, cries and the species facts on the Pokémon page.
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { pickAll, useLanguage } from '../i18n/language';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EvolutionTree from './explore/EvolutionTree';
import PokeImage from './explore/PokeImage';
import RefChip from './explore/RefChip';
import useResource from '../Hooks/useResource';
import { artworkUrl, spriteUrl, getJson, label, parseRef } from '../API/resources';
import { formatName, getTypeColor } from '../Utility/Utlity';

const Card = ({ title, children, className = '' }) => {
  const t = useT();
  return (
  <section className={`min-w-0 rounded-xl bg-white/80 p-3 sm:p-4 ${className}`}>
    <h3 className="mb-3 text-xl font-bold text-dex-ink">{t(title)}</h3>
    {children}
  </section>
  );
};

const Fact = ({ title, children }) => {
  const t = useT();
  return (
  <div className="min-w-0 rounded-lg bg-dex-panel/60 p-3">
    <dt className="text-xs font-semibold uppercase text-neutral-600">{t(title)}</dt>
    <dd className="mt-1 font-bold capitalize text-dex-ink break-words">{children}</dd>
  </div>
  );
};

const GROUPS = [
  [4, 'Takes 4× damage'],
  [2, 'Takes 2× damage'],
  [0.5, 'Takes ½ damage'],
  [0.25, 'Takes ¼ damage'],
  [0, 'Immune'],
];

const Matchups = ({ types }) => {
  const t = useT();
  const key = types.map((t) => t.type.name).join(',');
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all(key.split(',').map((t) => getJson(`type/${t}/`)))
      .then((all) => {
        const multipliers = {};
        all.forEach(({ damage_relations: r }) => {
          [[r.double_damage_from, 2], [r.half_damage_from, 0.5], [r.no_damage_from, 0]].forEach(([list, factor]) => {
            list.forEach((t) => {
              multipliers[t.name] = (multipliers[t.name] ?? 1) * factor;
            });
          });
        });
        if (active) setResult({ key, multipliers });
      })
      .catch(() => active && setResult({ key, multipliers: null }));
    return () => {
      active = false;
    };
  }, [key]);

  if (result?.key !== key) return <p className="text-sm text-neutral-600">{t('Working it out…')}</p>;
  if (!result.multipliers) return <p className="text-sm text-dex-red-dark">{t('Could not load type data.')}</p>;

  return (
    <div className="space-y-3">
      {GROUPS.map(([factor, title]) => {
        const matching = Object.keys(result.multipliers).filter((t) => result.multipliers[t] === factor);
        if (!matching.length) return null;
        return (
          <div key={factor}>
            <p className="mb-1 text-sm font-semibold text-neutral-700">{t(title)}</p>
            <div className="flex flex-wrap gap-2">
              {matching.map((t) => (
                <Link key={t} to={`/type/${t}`} className={`rounded-full px-3 py-1 text-sm font-bold capitalize text-white ${getTypeColor(t)}`}>
                  <Name resource="type" id={t} fallback={formatName(t)} />
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const PokemonExtras = ({ pokemon, species }) => {
  const t = useT();
  const { lang } = useLanguage();
  const chainRef = parseRef(species.evolution_chain?.url);
  const evolution = useResource(chainRef ? `evolution-chain/${chainRef.id}/` : null);
  const otherForms = species.varieties.filter((v) => v.pokemon.name !== pokemon.name);
  const evs = pokemon.stats.filter((s) => s.effort > 0);
  const cries = Object.entries(pokemon.cries || {}).filter(([, url]) => url);
  const entries = pickAll(species.flavor_text_entries, lang);

  return (
    <div className="mt-6 space-y-6">
      <Card title="Evolution Chain">
        {evolution.data && <EvolutionTree chain={evolution.data.chain} current={species.name} />}
        {evolution.loading && <p className="text-sm text-neutral-600">{t('Loading evolution…')}</p>}
        {evolution.error && <p className="text-sm text-dex-red-dark">{evolution.error}</p>}
        {!chainRef && <p className="text-sm text-neutral-600">{t('No evolution data.')}</p>}
      </Card>

      {(otherForms.length > 0 || pokemon.forms.length > 1) && (
        <Card title="Alternate Forms">
          {otherForms.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {otherForms.map(({ pokemon: form }) => {
                const id = parseRef(form.url).id;
                return (
                  <Link key={form.name} to={`/pokemon/${form.name}`} className="flex min-w-0 flex-col items-center rounded-xl border border-dex-ink/15 bg-dex-panel/60 p-2 text-center hover:bg-neutral-300">
                    <PokeImage sources={[artworkUrl(id), spriteUrl(id)]} alt={form.name} className="h-24 w-24 object-contain" />
                    <span className="mt-1 text-sm font-semibold capitalize text-dex-ink break-words">{label(form.name)}</span>
                  </Link>
                );
              })}
            </div>
          )}
          {pokemon.forms.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {pokemon.forms.map((form) => <RefChip key={form.name} value={form} />)}
            </div>
          )}
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Type Matchups">
          <Matchups types={pokemon.types} />
        </Card>
        <Card title="Cries">
          {cries.length === 0 && <p className="text-sm text-neutral-600">{t('No recordings.')}</p>}
          {cries.map(([name, url]) => (
            <div key={`${pokemon.name}-${name}`} className="mb-3">
              <p className="mb-1 text-xs font-semibold uppercase text-neutral-600">{t(name)}</p>
              <audio controls preload="none" src={url} className="w-full" />
            </div>
          ))}
        </Card>
      </div>

      <Card title="Training & Breeding">
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          <Fact title="Base experience">{pokemon.base_experience ?? '—'}</Fact>
          <Fact title="EV yield">{evs.length ? evs.map((s) => <div key={s.stat.name}>{s.effort} <Name resource="stat" id={s.stat.name} fallback={label(s.stat.name)} /></div>) : t('None')}</Fact>
          <Fact title="Capture rate">{species.capture_rate} / 255</Fact>
          <Fact title="Base friendship">{species.base_happiness ?? '—'}</Fact>
          <Fact title="Hatch cycles">{species.hatch_counter ?? '—'}</Fact>
          <Fact title="Growth rate"><RefChip value={species.growth_rate} /></Fact>
          <Fact title="Egg groups">
            <div className="flex flex-wrap gap-1">{species.egg_groups.map((g) => <RefChip key={g.name} value={g} />)}</div>
          </Fact>
          <Fact title="Colour"><RefChip value={species.color} /></Fact>
          <Fact title="Shape">{species.shape ? <RefChip value={species.shape} /> : '—'}</Fact>
          <Fact title="Introduced"><RefChip value={species.generation} /></Fact>
        </dl>
      </Card>

      <Card title="Pokédex Numbers">
        <div className="flex flex-wrap gap-2">
          {species.pokedex_numbers.map(({ entry_number, pokedex }) => (
            <Link key={pokedex.name} to={`/explore/pokedex/${parseRef(pokedex.url).id}`} className="rounded-lg bg-dex-panel/60 px-3 py-2 text-sm capitalize text-neutral-700 hover:bg-neutral-300">
              {label(pokedex.name)} <span className="font-bold text-dex-ink">#{entry_number}</span>
            </Link>
          ))}
        </div>
      </Card>

      {entries.length > 0 && (
        <Card title="Entries by Game">
          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {entries.map((e) => (
              <div key={e.version.name} className="rounded-lg bg-dex-panel/60 p-3">
                <p className="text-xs font-semibold uppercase text-dex-red-dark"><Name resource="version" id={e.version.name} fallback={label(e.version.name)} /></p>
                <p className="text-sm text-neutral-700">{e.flavor_text.replace(/[\n\f]/g, ' ')}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="flex flex-wrap gap-3 text-sm">
        <Link to={`/explore/pokemon/${pokemon.id}`} className="text-dex-red-dark underline hover:text-dex-red-dark">{t('All Pokémon data')}</Link>
        <Link to={`/explore/pokemon-species/${species.id}`} className="text-dex-red-dark underline hover:text-dex-red-dark">{t('All species data')}</Link>
      </div>
    </div>
  );
};

export default PokemonExtras;
