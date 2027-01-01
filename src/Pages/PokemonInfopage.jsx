import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { pick, useLanguage } from '../i18n/language';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, HeartPulse, Layers, Swords, Image as ImageIcon, Volume2, Sparkles } from 'lucide-react';

import { getTypeAccent, formatName } from '../Utility/Utlity';
import pokemonAPI from '../API/pokemonAPI';
import useNav from '../Hooks/useNav';
import useResource from '../Hooks/useResource';

import { LoadingSpinner } from '../Components/LoadingSpinner';
import { StatBar } from '../Infopage/StatBar';
import { MoveItem } from '../Infopage/MoveItem';
import { SpriteViewerModal } from '../Components/SpriteViewer';
import PokemonExtras from '../Components/PokemonExtras';
import TypeChips from '../Components/TypeChips';

const fetchFromUrl = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Network error while fetching from ${url}`);
    return response.json();
};

const getGenderRatio = (rate) => {
    if (rate === -1) return 'Genderless';
    const female = (rate / 8) * 100;
    return `♀ ${female}% / ♂ ${100 - female}%`;
};

const TABS = [
    ['stats', 'Stats', <HeartPulse size={16} />],
    ['about', 'About', <Layers size={16} />],
    ['moves', 'Moves', <Swords size={16} />],
    ['sprites', 'Sprites', <ImageIcon size={16} />],
];

const Fact = ({ label, value }) => {
  const t = useT();
  return (
    <div className="min-w-0 rounded-lg bg-dex-panel/60 p-3">
        <dt className="text-xs font-semibold uppercase text-neutral-600">{t(label)}</dt>
        <dd className="mt-1 font-bold text-dex-ink break-words">{value}</dd>
    </div>
  );
};

const Step = ({ id, disabled, children, label }) =>
    disabled ? (
        <span className="rounded-full bg-dex-panel p-2 text-neutral-400">{children}</span>
    ) : (
        <Link to={`/pokemon/${id}`} aria-label={label} title={label} className="rounded-full bg-dex-ink p-2 text-white hover:bg-neutral-700">
            {children}
        </Link>
    );

// The handheld's screen: artwork, shiny switch and cry button.
const Viewer = ({ pokemon, accent }) => {
  const t = useT();
    const [shiny, setShiny] = useState(false);
    const art = pokemon.sprites.other['official-artwork'];
    const normal = art.front_default || pokemon.sprites.front_default;
    const shinyArt = art.front_shiny || pokemon.sprites.front_shiny;
    const cry = pokemon.cries?.latest || pokemon.cries?.legacy;

    return (
        <div className="rounded-2xl bg-dex-panel p-3 shadow-inner">
            <div className={`flex aspect-square items-center justify-center rounded-xl ${accent.tint}`}>
                <img src={shiny ? shinyArt : normal} alt={`${pokemon.name}${shiny ? ' shiny' : ''}`} className="h-[85%] w-[85%] object-contain drop-shadow-2xl animate-fade-in" key={String(shiny)} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
                <button
                    onClick={() => cry && new Audio(cry).play().catch(() => {})}
                    disabled={!cry}
                    aria-label={t('Play cry')}
                    title={t('Play cry')}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-dex-blue text-white shadow-md hover:brightness-110 active:scale-95 disabled:opacity-40"
                >
                    <Volume2 size={18} />
                </button>
                {shinyArt && (
                    <button
                        onClick={() => setShiny(!shiny)}
                        aria-pressed={shiny}
                        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${shiny ? 'bg-dex-yellow text-dex-ink' : 'bg-dex-screen text-dex-ink hover:bg-neutral-300'}`}
                    >
                        <Sparkles size={16} /> {t('Shiny')}
                    </button>
                )}
            </div>
        </div>
    );
};

const PokemonInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const { lang } = useLanguage();
    const { goBack, gotoAbility } = useNav();
    const [activeTab, setActiveTab] = useState('stats');
    const [viewerSprite, setViewerSprite] = useState(null);
    const speciesCount = useResource('pokemon-species/?limit=1').data?.count;

    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null);
    const [locations, setLocations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadAllPokemonData = async () => {
            try {
                setLoading(true);
                setError(null);
                const pokemonData = await pokemonAPI.fetchPokemonDetails(id);
                const speciesData = await fetchFromUrl(pokemonData.species.url);
                const locationData = await pokemonAPI.fetchPokemonLocations(id);

                setPokemon(pokemonData);
                setSpecies(speciesData);
                setLocations(locationData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        if (id) {
            loadAllPokemonData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Accessing Pokédex Archives..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!pokemon || !species) return <div className="on-sky text-center text-xl mt-20">{t('No Pokémon data found.')}</div>;

    const accent = getTypeAccent(pokemon.types[0].type.name);
    const flavorText = pick(species.flavor_text_entries, lang)?.flavor_text.replace(/[\n\f]/g, ' ');
    const genus = pick(species.genera, lang)?.genus;

    const otherSprites = Object.entries(pokemon.sprites || {})
        .filter(([, value]) => typeof value === 'string' && value)
        .map(([key, value]) => ({ name: formatName(key), url: value }));

    const versionSprites = Object.entries(pokemon.sprites?.versions || {})
        .flatMap(([generation, games]) =>
            Object.entries(games).flatMap(([game, sprites]) =>
                Object.entries(sprites)
                    .filter(([, url]) => typeof url === 'string' && url)
                    .map(([type, url]) => ({ name: `${formatName(generation)} / ${formatName(game)} / ${formatName(type)}`, url }))
            )
        );
    const combinedSprites = [...otherSprites, ...versionSprites];

    return (
        <>
            <SpriteViewerModal
                sprite={viewerSprite}
                pokemonName={pokemon.name}
                onClose={() => setViewerSprite(null)}
            />

            <div className="w-full max-w-6xl mx-auto p-3 sm:p-4">
                <button onClick={goBack} className="on-sky flex items-center gap-2 font-semibold hover:underline mb-4">
                    <ArrowLeft size={20} />
                    {t('Back')}
                </button>

                <main className="bg-dex-screen rounded-3xl p-3 sm:p-6 shadow-2xl">
                    <header className="mb-5 flex items-center justify-between gap-2">
                        <Step id={species.id - 1} disabled={species.id <= 1} label={t('Previous Pokémon')}><ChevronLeft size={22} /></Step>
                        <div className="min-w-0 text-center">
                            <p className="font-bold text-neutral-500">#{species.id.toString().padStart(4, '0')}</p>
                            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dex-ink break-words">{pokemon.is_default ? pick(species.names, lang)?.name : formatName(pokemon.name)}</h1>
                            <p className="text-neutral-600">{genus}</p>
                            <TypeChips types={pokemon.types} linked className="mt-2" />
                            <div className="mt-2 flex flex-wrap justify-center gap-2 empty:hidden">
                                {[['Legendary', species.is_legendary], ['Mythical', species.is_mythical], ['Baby', species.is_baby]]
                                    .filter(([, on]) => on)
                                    .map(([text]) => <span key={text} className="rounded-full bg-dex-yellow px-3 py-0.5 text-xs font-bold text-dex-ink">{t(text)}</span>)}
                            </div>
                        </div>
                        <Step id={species.id + 1} disabled={!speciesCount || species.id >= speciesCount} label={t('Next Pokémon')}><ChevronRight size={22} /></Step>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                        <div className="lg:col-span-2 space-y-3 w-full max-w-md mx-auto lg:max-w-none">
                            <Viewer key={pokemon.name} pokemon={pokemon} accent={accent} />
                            <dl className="grid grid-cols-2 gap-3">
                                <Fact label="Height" value={`${pokemon.height / 10} m`} />
                                <Fact label="Weight" value={`${pokemon.weight / 10} kg`} />
                            </dl>
                            <div>
                                <h3 className="mb-2 text-xs font-semibold uppercase text-neutral-600">{t('Abilities')}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {pokemon.abilities.map(({ ability, is_hidden }) => (
                                        <button key={ability.name} onClick={() => gotoAbility(ability.name)} className="rounded-full bg-dex-panel px-4 py-1.5 text-sm font-bold text-dex-ink hover:bg-neutral-300">
                                            <Name resource="ability" id={ability.name} fallback={formatName(ability.name)} />
                                            {is_hidden && <span className="ml-1.5 text-xs font-semibold text-neutral-500">{t('Hidden')}</span>}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 min-w-0">
                            <nav role="tablist" className="grid grid-cols-4 gap-1 rounded-full bg-dex-panel p-1">
                                {TABS.map(([key, label, icon]) => (
                                    <button
                                        key={key}
                                        role="tab"
                                        aria-selected={activeTab === key}
                                        onClick={() => setActiveTab(key)}
                                        className={`flex min-w-0 items-center justify-center gap-1.5 rounded-full py-2 text-sm font-bold ${activeTab === key ? 'bg-dex-ink text-white' : 'text-neutral-600 hover:text-dex-ink'}`}
                                    >
                                        <span className="hidden sm:block">{icon}</span>
                                        {t(label)}
                                    </button>
                                ))}
                            </nav>

                            <div className="pt-4 min-h-[400px]">
                                {activeTab === 'stats' && (
                                    <div className="space-y-3 animate-fade-in">
                                        <p className="rounded-xl bg-dex-panel/60 p-4 text-sm leading-relaxed text-dex-ink">{flavorText}</p>
                                        {pokemon.stats.map(s => <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />)}
                                        <div className="flex justify-between border-t-2 border-dex-panel pt-3 font-extrabold text-dex-ink">
                                            <span>{t('TOTAL')}</span>
                                            <span>{pokemon.stats.reduce((total, s) => total + s.base_stat, 0)}</span>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'about' && (
                                    <div className="space-y-3 animate-fade-in">
                                        <dl className="grid grid-cols-2 gap-3">
                                            <Fact label="Gender" value={t(getGenderRatio(species.gender_rate))} />
                                            <Fact label="Growth rate" value={<Name resource="growth-rate" id={species.growth_rate.name} fallback={formatName(species.growth_rate.name)} />} />
                                            <Fact label="Egg groups" value={species.egg_groups.length ? species.egg_groups.map((g, i) => <span key={g.name}>{i > 0 && ', '}<Name resource="egg-group" id={g.name} fallback={formatName(g.name)} /></span>) : '—'} />
                                            <Fact label="Habitat" value={species.habitat ? <Name resource="pokemon-habitat" id={species.habitat.name} fallback={formatName(species.habitat.name)} /> : t('Unknown')} />
                                        </dl>
                                        <dl><Fact label="Held items" value={pokemon.held_items.length ? pokemon.held_items.map((h, i) => <span key={h.item.name}>{i > 0 && ', '}<Name resource="item" id={h.item.name} fallback={formatName(h.item.name)} /></span>) : t('None')} /></dl>
                                        <div>
                                            <h4 className="mb-2 font-bold text-dex-ink">{t('Where to find it')}</h4>
                                            {locations && locations.length > 0 ? (
                                                <div className="max-h-48 overflow-y-auto rounded-lg bg-dex-panel/60 p-3 text-sm space-y-1">
                                                    {locations.map(loc => <p key={loc.location_area.name}><Name resource="location-area" id={loc.location_area.name} fallback={formatName(loc.location_area.name)} /></p>)}
                                                </div>
                                            ) : <p className="text-sm text-neutral-600">{t('Not found in the wild.')}</p>}
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'moves' && <div className="animate-fade-in"><MoveItem key={pokemon.name} moves={pokemon.moves} /></div>}

                                {activeTab === 'sprites' && (
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[28rem] overflow-y-auto animate-fade-in pr-1">
                                        {combinedSprites.map(sprite => (
                                            <button
                                                key={sprite.name}
                                                className="flex min-w-0 flex-col items-center justify-center rounded-lg bg-dex-panel/60 p-2 text-center hover:bg-neutral-300"
                                                onClick={() => setViewerSprite(sprite)}
                                            >
                                                <img src={sprite.url} alt={sprite.name} loading="lazy" className="w-20 h-20 object-contain" />
                                                <span className="mt-1 text-xs text-neutral-600 break-words w-full">{sprite.name}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <PokemonExtras key={pokemon.name} pokemon={pokemon} species={species} />
                </main>
            </div>
        </>
    );
};

export default PokemonInfoPage;
