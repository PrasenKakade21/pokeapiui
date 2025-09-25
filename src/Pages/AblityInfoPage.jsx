import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, User, BrainCircuit, History } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Main Page Component ---
const AbilityInfoPage = () => {
    const { id } = useParams();
    const [ability, setAbility] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { gotoPokemon, goBack } = useNav();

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
    if (error) return <div className="text-red-400 text-center text-xl mt-20">Error: {error}</div>;
    if (!ability) return <div className="text-gray-400 text-center text-xl mt-20">No Ability data found</div>;

    // Find the best English descriptions
    const effectEntry = ability.effect_entries.find(entry => entry.language.name === 'en');
    const flavorTextEntry = ability.flavor_text_entries.find(entry => entry.language.name === 'en');
    const effectChanges = ability.effect_changes || [];

    // Accent color for this page (purple for abilities)
    const accentColor = 'purple';

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 text-cyan-300 hover:text-cyan-100 mb-4 transition-colors">
                <ArrowLeft size={20} />
                Back
            </button>

            <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/10">
                {/* --- Header Section --- */}
                <header className={`text-center mb-8 p-6 rounded-xl bg-${accentColor}-500 bg-opacity-20`}>
                    <h1 className={`text-5xl md:text-7xl font-bold capitalize tracking-tight text-${accentColor}-300`}>
                        {formatName(ability.name)}
                    </h1>
                    <div className="flex justify-center items-center gap-4 mt-2">
                      {ability.generation?.name && (
                          <p className="text-lg text-gray-300 capitalize">
                              Introduced in {formatName(ability.generation.name)}
                          </p>
                      )}
                      {ability.is_main_series && (
                        <span className="text-sm font-bold bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full">Main Series</span>
                      )}
                    </div>
                </header>

                {/* --- Main Content Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* --- Left Column (3/5): Descriptions --- */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2">
                                <BrainCircuit /> Game Effect
                            </h3>
                            <p className="text-gray-300 leading-relaxed">
                                {effectEntry ? effectEntry.effect : 'No detailed effect description available.'}
                            </p>
                        </div>

                        {/* ADDED: Effect Changes Section */}
                        {effectChanges.length > 0 && (
                          <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2">
                                <History /> Version History
                            </h3>
                            <div className="space-y-4">
                              {effectChanges.map(change => {
                                const changeEffect = change.effect_entries.find(e => e.language.name === 'en');
                                return (
                                  <div key={change.version_group.name}>
                                    <h4 className="font-bold text-purple-300 capitalize">{formatName(change.version_group.name)}</h4>
                                    <p className="text-gray-300 text-sm leading-relaxed pl-2 border-l-2 border-purple-500/50">
                                      {changeEffect ? changeEffect.effect : 'Effect description not available for this version.'}
                                    </p>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        )}
                        
                        <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2">
                                <BookOpen /> Lore
                            </h3>
                            <p className="text-gray-300 italic leading-relaxed">
                                {flavorTextEntry ? flavorTextEntry.flavor_text : 'No flavor text available.'}
                            </p>
                        </div>
                    </div>

                    {/* --- Right Column (2/5): Pokémon List --- */}
                    <div className="lg:col-span-2 bg-white/5 p-4 rounded-xl">
                        <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2">
                            <User /> Pokémon ({ability.pokemon.length})
                        </h3>
                        {ability.pokemon && ability.pokemon.length > 0 ? (
                            // REVERTED: Tile-based format for the Pokémon list
                            <div className="max-h-[400px] overflow-y-auto pr-2 flex flex-wrap gap-2">
                                {ability.pokemon.map(({ pokemon: p, is_hidden }) => (
                                    <span
                                        key={p.name}
                                        onClick={() => gotoPokemon(p.name)}
                                        className="bg-black/20 hover:bg-black/40 text-gray-200 px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors flex items-center gap-1"
                                    >
                                        {formatName(p.name)}
                                        {is_hidden && (
                                            <span className="text-xs font-bold text-purple-300" title="Hidden Ability">(H)</span>
                                        )}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-400">No Pokémon are listed with this ability.</p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AbilityInfoPage;