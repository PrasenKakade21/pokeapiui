import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Dices, Target, Droplet, Zap, BookOpen, User, Swords, Sun, Atom, HelpCircle } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName, getTypeColor } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Reusable Sub-components ---

// A small, colored, clickable badge for displaying a Pokémon type
const TypeBadge = ({ typeName, onClick }) => {
    const typeColor = getTypeColor(typeName);
    return (
        <div
            onClick={onClick}
            className={`px-4 py-2 rounded-full text-lg font-bold text-white capitalize cursor-pointer transition-transform hover:scale-105 ${typeColor}`}
        >
            {formatName(typeName)}
        </div>
    );
};

// A compact component for displaying a single move stat
const StatPill = ({ icon, label, value }) => (
    <div className="bg-black/20 p-4 rounded-lg text-center">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400 font-semibold uppercase">
            {React.createElement(icon, { className: "h-4 w-4" })}
            <span>{label}</span>
        </div>
        <div className="font-bold capitalize text-2xl text-white mt-1">
            {value}
        </div>
    </div>
);


// --- Main Page Component ---
const MoveInfoPage = () => {
    const { id } = useParams();
    const [moveData, setMoveData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { gotoPokemon, gotoType, goBack } = useNav();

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
    if (error) return <div className="text-red-400 text-center text-xl mt-20">Error: {error}</div>;
    if (!moveData) return <div className="text-gray-400 text-center text-xl mt-20">No Move data found</div>;

    const { name, generation, type, damage_class, power, accuracy, pp, priority, effect_entries, flavor_text_entries, learned_by_pokemon } = moveData;
    
    const effectEntry = effect_entries?.find(entry => entry.language.name === 'en');
    const flavorTextEntry = flavor_text_entries?.find(entry => entry.language.name === 'en');
    const accentTypeColor = type.name;

    const getDamageClassIcon = (className) => {
        switch (className) {
            case 'physical': return Swords;
            case 'special': return Sun;
            case 'status': return HelpCircle;
            default: return Atom;
        }
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 text-cyan-300 hover:text-cyan-100 mb-4 transition-colors">
                <ArrowLeft size={20} />
                Back
            </button>

            <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/10">
                {/* --- Header Section --- */}
                <header className={`text-center mb-8 p-6 rounded-xl bg-opacity-20 ${getTypeColor(accentTypeColor)}`}>
                    <h1 className={`text-5xl md:text-7xl font-bold capitalize tracking-tight ${getTypeColor(accentTypeColor).replace('bg-', 'text-')}`}>
                        {formatName(name)}
                    </h1>
                    {generation?.name && (
                        <p className="text-lg text-gray-300 capitalize mt-1">
                            Introduced in {formatName(generation.name)}
                        </p>
                    )}
                </header>

                {/* --- Main Content Grid --- */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* --- Left Column (2/5): Battle Stats --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white/5 p-4 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-4 text-center">Battle Stats</h3>
                            <div className="space-y-4">
                               <div className="flex justify-center">
                                 <TypeBadge typeName={type.name} onClick={() => gotoType(type.name)} />
                               </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <StatPill icon={getDamageClassIcon(damage_class.name)} label="Class" value={formatName(damage_class.name)} />
                                    <StatPill icon={Dices} label="Power" value={power !== null ? power : '—'} />
                                    <StatPill icon={Target} label="Accuracy" value={accuracy !== null ? `${accuracy}%` : '—'} />
                                    <StatPill icon={Droplet} label="PP" value={pp !== null ? pp : '—'} />
                                </div>
                                <StatPill icon={Zap} label="Priority" value={priority !== null ? priority : '—'} />
                            </div>
                        </div>
                         <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2">
                                <BookOpen /> Lore
                            </h3>
                            <p className="text-gray-300 italic leading-relaxed">
                                {flavorTextEntry ? flavorTextEntry.flavor_text : 'No flavor text available for this move.'}
                            </p>
                        </div>
                    </div>

                    {/* --- Right Column (3/5): Descriptions & Pokémon --- */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3">Effect</h3>
                            <p className="text-gray-300 leading-relaxed">
                                {effectEntry ? effectEntry.effect.replace('$effect_chance', `${moveData.effect_chance}`): 'No detailed effect description available.'}
                            </p>
                            {effectEntry?.short_effect && (
                                <p className="text-gray-400 mt-3 text-sm italic pl-2 border-l-2 border-white/20">
                                    {effectEntry.short_effect.replace('$effect_chance', `${moveData.effect_chance}`)}
                                </p>
                            )}
                        </div>

                         <div className="bg-white/5 p-4 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3">Learned By Pokémon ({learned_by_pokemon.length})</h3>
                            {learned_by_pokemon && learned_by_pokemon.length > 0 ? (
                                <div className="max-h-80 overflow-y-auto pr-2 flex flex-wrap gap-2">
                                    {learned_by_pokemon.map((p) => (
                                        <span
                                            key={p.name}
                                            onClick={() => gotoPokemon(p.name)}
                                            className="bg-black/20 hover:bg-black/40 text-gray-200 px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors"
                                        >
                                            {formatName(p.name)}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-400">No Pokémon are listed that learn this move.</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MoveInfoPage;
