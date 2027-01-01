import { pick, useLanguage } from '../i18n/language';
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import MoreData from '../Components/explore/MoreData';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, User, BrainCircuit, History } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Main Page Component ---
const AbilityInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const [ability, setAbility] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { gotoPokemon, goBack } = useNav();
    const { lang } = useLanguage();

    useEffect(() => {
        const loadAbilityData = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await pokemonAPI.fetchAbilityDetails(id);
                setAbility(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadAbilityData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Querying Ability databanks..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!ability) return <div className="on-sky text-center text-xl mt-20">{t('No Ability data found')}</div>;

    // Find the best English descriptions
    const effectEntry = pick(ability.effect_entries, lang);
    const flavorTextEntry = pick(ability.flavor_text_entries, lang);
    const effectChanges = ability.effect_changes || [];

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 on-sky font-semibold hover:underline mb-4">
                <ArrowLeft size={20} />
                {t('Back')}
            </button>

            <main className="bg-dex-screen rounded-2xl p-4 sm:p-6 shadow-2xl border border-dex-ink/15">
                {/* --- Header Section --- */}
                <header className={`text-center mb-8 p-6 rounded-xl bg-purple-500/20`}>
                    <h1 className={`text-4xl sm:text-5xl md:text-7xl font-bold capitalize tracking-tight break-words text-purple-700`}>
                        {pick(ability.names, lang)?.name ?? formatName(ability.name)}
                    </h1>
                    <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 mt-2">
                      {ability.generation?.name && (
                          <p className="text-lg text-neutral-700 capitalize">
                              {t('Introduced in {name}', { name: <Name resource="generation" id={ability.generation.name} fallback={formatName(ability.generation.name)} /> })}
                          </p>
                      )}
                      {ability.is_main_series && (
                        <span className="text-sm font-bold bg-dex-panel text-dex-red-dark px-3 py-1 rounded-full">{t('Main Series')}</span>
                      )}
                    </div>
                </header>

                {/* --- Main Content Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* --- Left Column (3/5): Descriptions --- */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white/80 p-6 rounded-xl">
                            <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                                <BrainCircuit /> {t('Game Effect')}
                            </h3>
                            <p className="text-neutral-700 leading-relaxed">
                                {effectEntry ? effectEntry.effect : t('No detailed effect description available.')}
                            </p>
                        </div>

                        {/* ADDED: Effect Changes Section */}
                        {effectChanges.length > 0 && (
                          <div className="bg-white/80 p-6 rounded-xl">
                            <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                                <History /> {t('Version History')}
                            </h3>
                            <div className="space-y-4">
                              {effectChanges.map(change => {
                                const changeEffect = pick(change.effect_entries, lang);
                                return (
                                  <div key={change.version_group.name}>
                                    <h4 className="font-bold text-purple-700 capitalize">{formatName(change.version_group.name)}</h4>
                                    <p className="text-neutral-700 text-sm leading-relaxed pl-2 border-l-2 border-purple-500/50">
                                      {changeEffect ? changeEffect.effect : t('Effect description not available for this version.')}
                                    </p>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-white/80 p-6 rounded-xl">
                            <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                                <BookOpen /> {t('Lore')}
                            </h3>
                            <p className="text-neutral-700 italic leading-relaxed">
                                {flavorTextEntry ? flavorTextEntry.flavor_text : t('No flavor text available.')}
                            </p>
                        </div>
                    </div>

                    {/* --- Right Column (2/5): Pokémon List --- */}
                    <div className="lg:col-span-2 bg-white/80 p-4 rounded-xl">
                        <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                            <User /> Pokémon ({ability.pokemon.length})
                        </h3>
                        {ability.pokemon && ability.pokemon.length > 0 ? (
                            // REVERTED: Tile-based format for the Pokémon list
                            <div className="max-h-[400px] overflow-y-auto pr-2 flex flex-wrap gap-2">
                                {ability.pokemon.map(({ pokemon: p, is_hidden }) => (
                                    <span
                                        key={p.name}
                                        onClick={() => gotoPokemon(p.name)}
                                        className="bg-dex-panel/60 hover:bg-neutral-300 text-dex-ink px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors flex items-center gap-1"
                                    >
                                        <Name resource="pokemon-species" id={p.name} fallback={formatName(p.name)} />
                                        {is_hidden && (
                                            <span className="text-xs font-bold text-purple-700" title={t('Hidden Ability')}>(H)</span>
                                        )}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-neutral-600">{t('No Pokémon are listed with this ability.')}</p>
                        )}
                    </div>
                </div>

                <MoreData resource="ability" id={id} omit={['effect_entries', 'effect_changes', 'pokemon', 'generation', 'is_main_series']} />
            </main>
        </div>
    );
};

export default AbilityInfoPage;