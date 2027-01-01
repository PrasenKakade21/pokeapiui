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
import { formatName, getTypeColor, getTypeAccent } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

const MoveInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const [moveData, setMoveData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { goBack } = useNav();
    const { lang } = useLanguage();

    useEffect(() => {
        const loadMoveData = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await pokemonAPI.fetchMoveDetails(id);
                setMoveData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadMoveData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Analyzing Move data..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!moveData) return <div className="on-sky text-center text-xl mt-20">{t('No Move data found')}</div>;

    const { name, generation, type, damage_class, power, accuracy, pp, priority, effect_chance, effect_entries, flavor_text_entries, learned_by_pokemon } = moveData;
    const local = (entries) => pick(entries, lang);
    const effect = local(effect_entries)?.effect.replaceAll('$effect_chance', effect_chance);
    const flavor = local(flavor_text_entries)?.flavor_text.replace(/[\n\f]/g, ' ');
    const accent = getTypeAccent(type.name);

    return (
        <div className="w-full max-w-6xl mx-auto p-3 sm:p-4">
            <BackButton onClick={goBack} />
            <main className="rounded-3xl bg-dex-screen p-3 sm:p-6 shadow-2xl">
                <header className="mb-5 text-center">
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dex-ink break-words">{pick(moveData.names, lang)?.name ?? formatName(name)}</h1>
                    <div className="mt-2 flex flex-wrap justify-center gap-2">
                        <Link to={`/type/${type.name}`} className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase text-white ${getTypeColor(type.name)}`}><Name resource="type" id={type.name} fallback={type.name} /></Link>
                        <span className="rounded-full bg-dex-ink px-3 py-0.5 text-xs font-bold uppercase text-white">{damage_class ? <Name resource="move-damage-class" id={damage_class.name} fallback={damage_class.name} /> : t('Unknown')}</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                    <div className="lg:col-span-2 space-y-3 w-full max-w-md mx-auto lg:max-w-none">
                        <Screen tint={accent.tint}>
                            <div className="text-center">
                                <p className={`text-7xl sm:text-8xl font-extrabold ${accent.text}`}>{power ?? '—'}</p>
                                <p className="text-sm font-bold uppercase tracking-widest text-neutral-700">{t('Power')}</p>
                            </div>
                        </Screen>
                        <Panel>
                            <div className="space-y-3">
                                <Meter label="Power" value={power} max={200} color="bg-dex-red" />
                                <Meter label="Accuracy" value={accuracy} max={100} suffix="%" color="bg-dex-green" />
                                <Meter label="PP" value={pp} max={40} color="bg-dex-blue" />
                            </div>
                        </Panel>
                        <dl className="grid grid-cols-2 gap-3">
                            <Fact label="Priority">{priority}</Fact>
                            <Fact label="Introduced">{generation ? <Name resource="generation" id={generation.name} fallback={formatName(generation.name)} /> : '—'}</Fact>
                        </dl>
                    </div>

                    <div className="lg:col-span-3 min-w-0 space-y-3">
                        {flavor && <p className="rounded-xl bg-dex-panel/60 p-4 text-sm leading-relaxed text-dex-ink">{flavor}</p>}
                        <Panel title="Effect">
                            <p className="leading-relaxed text-neutral-700">{effect ?? t('No detailed effect description available.')}</p>
                        </Panel>
                        <Panel title={t('Learned by ({n})', { n: learned_by_pokemon.length })}>
                            <PokemonGrid key={name} pokemon={learned_by_pokemon} />
                        </Panel>
                    </div>
                </div>

                <MoreData resource="move" id={id} omit={['type', 'damage_class', 'power', 'accuracy', 'pp', 'priority', 'generation', 'effect_entries', 'learned_by_pokemon']} />
            </main>
        </div>
    );
};

export default MoveInfoPage;
