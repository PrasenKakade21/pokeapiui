import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { pick, useLanguage } from '../i18n/language';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import MoreData from '../Components/explore/MoreData';
import PokemonGrid from '../Components/PokemonGrid';
import { BackButton, Fact, Meter, Panel, Screen } from '../Components/Dex';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

const ItemInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const [itemData, setItemData] = useState(null);
    const [extraData, setExtraData] = useState(null); // NEW: State for Berry or Machine data
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { goBack } = useNav();
    const { lang } = useLanguage();

    useEffect(() => {
        const loadItemData = async () => {
            try {
                setLoading(true);
                setError(null);
                setItemData(null);
                setExtraData(null);

                // Step 1: Fetch the base item data
                const baseData = await pokemonAPI.fetchItemDetails(id);
                setItemData(baseData);

                // Step 2: Conditionally fetch extra data based on category
                const category = baseData.category.name;
                if (baseData.name.endsWith('-berry')) {
                    // FIXED: Berries endpoint uses the berry name (e.g., "cheri"), not the item name ("cheri-berry") or item ID.
                    const berryName = baseData.name.replace('-berry', '');
                    const berryData = await pokemonAPI.fetchBerryDetails(berryName);
                    setExtraData(berryData);
                } else if (category === 'all-machines') {
                    // The machine endpoint is tricky and might fail if the ID format is unexpected
                    try {
                        // FIXED: The machine endpoint uses a numeric ID, which corresponds to the base item's ID.
                        // One entry per game, in no fixed order: take the newest version group
                        const idOf = (resource) => Number(resource.url.split('/').at(-2));
                        const latest = [...baseData.machines].sort((a, b) => idOf(b.version_group) - idOf(a.version_group))[0];
                        const machineId = idOf(latest.machine);
                        const machineData = await pokemonAPI.fetchMachineDetails(machineId);
                        setExtraData(machineData);
                    } catch (machineError) {
                        console.warn("Could not fetch machine-specific details:", machineError);
                    }
                }

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadItemData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Loading Item data..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!itemData) return <div className="on-sky text-center text-xl mt-20">{t('No Item data found')}</div>;

    const { name, category, generation, cost, fling_power, effect_entries, flavor_text_entries, sprites, held_by_pokemon } = itemData;
    const local = (entries) => pick(entries, lang);
    const effect = local(effect_entries)?.effect;
    const flavor = local(flavor_text_entries)?.text?.replace(/[\n\f]/g, ' ');

    return (
        <div className="w-full max-w-6xl mx-auto p-3 sm:p-4">
            <BackButton onClick={goBack} />
            <main className="rounded-3xl bg-dex-screen p-3 sm:p-6 shadow-2xl">
                <header className="mb-5 text-center">
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dex-ink break-words">{pick(itemData.names, lang)?.name ?? formatName(name)}</h1>
                    <span className="mt-2 inline-block rounded-full bg-dex-ink px-3 py-0.5 text-xs font-bold uppercase text-white"><Name resource="item-category" id={category.name} fallback={formatName(category.name)} /></span>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                    <div className="lg:col-span-2 space-y-3 w-full max-w-xs mx-auto lg:max-w-none">
                        <Screen tint="bg-dex-yellow/20">
                            {sprites?.default
                                ? <img src={sprites.default} alt={name} className="h-2/3 w-2/3 object-contain [image-rendering:pixelated] drop-shadow-xl" />
                                : <span className="text-neutral-500">{t('No picture')}</span>}
                        </Screen>
                        <dl className="grid grid-cols-2 gap-3">
                            <Fact label="Cost">{cost > 0 ? cost.toLocaleString() : t('Not sold')}</Fact>
                            <Fact label="Fling power">{fling_power ?? '—'}</Fact>
                            {generation && <Fact label="Introduced"><Name resource="generation" id={generation.name} fallback={formatName(generation.name)} /></Fact>}
                        </dl>
                    </div>

                    <div className="lg:col-span-3 min-w-0 space-y-3">
                        {flavor && <p className="rounded-xl bg-dex-panel/60 p-4 text-sm leading-relaxed text-dex-ink">{flavor}</p>}
                        <Panel title="Effect">
                            <p className="leading-relaxed text-neutral-700">{effect ?? t('No detailed effect description available.')}</p>
                        </Panel>
                        {extraData?.firmness && (
                            <Panel title={t('Berry flavors · {name}', { name: <Name resource="berry-firmness" id={extraData.firmness.name} fallback={formatName(extraData.firmness.name)} /> })}>
                                <div className="space-y-3">
                                    {extraData.flavors.map(({ flavor: taste, potency }) => (
                                        <Meter key={taste.name} label={<Name resource="berry-flavor" id={taste.name} fallback={taste.name} />} value={potency} max={40} color="bg-dex-yellow" />
                                    ))}
                                </div>
                            </Panel>
                        )}
                        {extraData?.move && (
                            <Panel title="Teaches">
                                <Link to={`/move/${extraData.move.name}`} className="block rounded-xl bg-dex-screen p-3 shadow-sm hover:shadow-md">
                                    <span className="block text-xl font-extrabold text-dex-ink"><Name resource="move" id={extraData.move.name} fallback={formatName(extraData.move.name)} /></span>
                                    <span className="text-sm text-neutral-600">{t('In {name}', { name: formatName(extraData.version_group.name) })}</span>
                                </Link>
                            </Panel>
                        )}
                        <Panel title="Held by">
                            {held_by_pokemon?.length > 0
                                ? <PokemonGrid key={name} pokemon={held_by_pokemon.map((h) => h.pokemon)} />
                                : <p className="text-sm text-neutral-600">{t('No wild Pokémon hold this item.')}</p>}
                        </Panel>
                    </div>
                </div>

                <MoreData resource="item" id={id} omit={['sprites', 'category', 'cost', 'fling_power', 'effect_entries', 'held_by_pokemon', 'generation']} />
                {name.endsWith('-berry') && <MoreData resource="berry" id={name.replace('-berry', '')} omit={['firmness', 'flavors']} />}
            </main>
        </div>
    );
};

export default ItemInfoPage;
