import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import MoreData from '../Components/explore/MoreData';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Swords, Shield, ShieldOff, Sun, Moon, Sparkles } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName, getTypeColor, getTypeAccent } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Reusable Sub-components ---

// A small, colored, clickable badge for displaying a Pokémon type
const TypeBadge = ({ typeName, onClick }) => {
    const typeColor = getTypeColor(typeName);
    return (
        <span
            onClick={onClick}
            className={`px-3 py-1 rounded-full text-sm font-bold text-white capitalize cursor-pointer transition-transform hover:scale-105 ${typeColor}`}
        >
            <Name resource="type" id={typeName} fallback={formatName(typeName)} />
        </span>
    );
};

// A component to render one of the damage relation sections
const DamageSection = ({ title, types, onTypeClick, icon }) => {
  const t = useT();
    if (!types || types.length === 0) return null;
    return (
        <div>
            <h4 className="flex items-center gap-2 font-semibold text-lg text-neutral-700 mb-2">
                {React.createElement(icon, { className: "h-5 w-5" })}
                {t(title)}
            </h4>
            <div className="flex flex-wrap gap-2 bg-dex-panel/60 p-3 rounded-lg">
                {types.map(type => (
                    <TypeBadge key={type.name} typeName={type.name} onClick={() => onTypeClick(type.name)} />
                ))}
            </div>
        </div>
    );
};


// --- Main Page Component ---
const TypeInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const [typeData, setTypeData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { gotoPokemon, gotoMove, goBack, gotoType } = useNav();

    useEffect(() => {
        const loadTypeData = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await pokemonAPI.fetchTypeDetails(id);
                setTypeData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadTypeData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Analyzing Type properties..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!typeData) return <div className="on-sky text-center text-xl mt-20">{t('No Type data found')}</div>;

    const { damage_relations, name, pokemon, moves, generation } = typeData;
    const accent = getTypeAccent(name);

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 on-sky font-semibold hover:underline mb-4">
                <ArrowLeft size={20} />
                {t('Back to Explorer')}
            </button>

            <main className="bg-dex-screen rounded-2xl p-4 sm:p-6 shadow-2xl border border-dex-ink/15">
                {/* --- Header Section --- */}
                <header className={`text-center mb-8 p-6 rounded-xl ${accent.tint}`}>
                    <h1 className={`text-4xl sm:text-5xl md:text-7xl p-2 font-bold capitalize tracking-tight text-dex-ink`}>
                        {t('{name} Type', { name: <Name resource="type" id={name} fallback={formatName(name)} /> })}
                    </h1>
                    {generation?.name && (
                        <p className="text-lg text-neutral-700 capitalize mt-1">
                            {t('Introduced in {name}', { name: <Name resource="generation" id={generation.name} fallback={formatName(generation.name)} /> })}
                        </p>
                    )}
                </header>

                {/* --- Main Content Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* --- Left Column: Damage Relations --- */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-dex-ink mb-4 flex items-center gap-3"><Shield className="h-8 w-8"/>{t('Defensive Matchups')}</h3>
                            <div className="space-y-4">
                                <DamageSection title="Weak To (Takes 2x)" types={damage_relations.double_damage_from} onTypeClick={gotoType} icon={ShieldOff} />
                                <DamageSection title="Resists (Takes 0.5x)" types={damage_relations.half_damage_from} onTypeClick={gotoType} icon={Shield} />
                                <DamageSection title="Immune To (Takes 0x)" types={damage_relations.no_damage_from} onTypeClick={gotoType} icon={Sparkles} />
                            </div>
                        </div>
                         <div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-dex-ink mb-4 flex items-center gap-3"><Swords className="h-8 w-8"/>{t('Offensive Matchups')}</h3>
                            <div className="space-y-4">
                                <DamageSection title="Super Effective Against (Deals 2x)" types={damage_relations.double_damage_to} onTypeClick={gotoType} icon={Sun} />
                                <DamageSection title="Not Very Effective Against (Deals 0.5x)" types={damage_relations.half_damage_to} onTypeClick={gotoType} icon={Moon} />
                                <DamageSection title="No Effect Against (Deals 0x)" types={damage_relations.no_damage_to} onTypeClick={gotoType} icon={Sparkles} />
                            </div>
                        </div>
                    </div>

                    {/* --- Right Column: Pokémon and Moves --- */}
                    <div className="space-y-8">
                        {/* Pokémon List */}
                        <div className="bg-white/80 p-4 rounded-xl">
                            <h3 className="font-bold text-dex-ink text-2xl mb-3">{t('Pokémon with this Type ({n})', { n: pokemon.length })}</h3>
                             <div className="max-h-60 overflow-y-auto pr-2 flex flex-wrap gap-2">
                                {pokemon.map(({ pokemon: p }) => (
                                    <span key={p.name} onClick={() => gotoPokemon(p.name)}
                                          className="bg-dex-panel/60 hover:bg-neutral-300 text-dex-ink px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors">
                                        <Name resource="pokemon-species" id={p.name} fallback={formatName(p.name)} />
                                    </span>
                                ))}
                            </div>
                        </div>
                        {/* Moves List */}
                        <div className="bg-white/80 p-4 rounded-xl">
                            <h3 className="font-bold text-dex-ink text-2xl mb-3">{t('Moves of this Type ({n})', { n: moves.length })}</h3>
                             <div className="max-h-60 overflow-y-auto pr-2 flex flex-wrap gap-2">
                                {moves.map((move) => (
                                    <span key={move.name} onClick={() => gotoMove(move.name)}
                                          className="bg-dex-panel/60 hover:bg-neutral-300 text-dex-ink px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors">
                                        <Name resource="move" id={move.name} fallback={formatName(move.name)} />
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                <MoreData resource="type" id={id} omit={['damage_relations', 'pokemon', 'moves', 'generation']} />
            </main>
        </div>
    );
};

export default TypeInfoPage;