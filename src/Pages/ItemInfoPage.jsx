import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Package, BookOpen, Sparkles, DollarSign, Zap, Users, Leaf, BarChart, Cog, Swords } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Reusable Sub-components ---

const StatPill = ({ icon, label, value }) => (
    <div className="bg-black/20 p-4 rounded-lg text-center flex-1">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400 font-semibold uppercase">
            {React.createElement(icon, { className: "h-4 w-4" })}
            <span>{label}</span>
        </div>
        <div className="font-bold capitalize text-2xl text-white mt-1">
            {value}
        </div>
    </div>
);

// NEW: Component to display berry flavors
const BerryFlavorsChart = ({ flavors }) => (
    <div className="space-y-2">
        {flavors.map(flavor => (
            <div key={flavor.flavor.name} className="flex items-center justify-between">
                <span className="capitalize text-gray-300">{formatName(flavor.flavor.name)}</span>
                <div className="w-1/2 bg-black/20 rounded-full h-4">
                    <div 
                        className="bg-yellow-400 h-4 rounded-full" 
                        style={{ width: `${(flavor.potency / 50) * 100}%` }} // Potency can go up to 50
                    ></div>
                </div>
            </div>
        ))}
    </div>
);


// --- Main Page Component ---
const ItemInfoPage = () => {
    const { id } = useParams();
    const [itemData, setItemData] = useState(null);
    const [extraData, setExtraData] = useState(null); // NEW: State for Berry or Machine data
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { goBack, gotoPokemon, gotoMove } = useNav();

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
                if (category === 'berries') {
                    // FIXED: Berries endpoint uses the berry name (e.g., "cheri"), not the item name ("cheri-berry") or item ID.
                    const berryName = baseData.name.replace('-berry', '');
                    const berryData = await pokemonAPI.fetchBerryDetails(berryName);
                    setExtraData(berryData);
                } else if (category === 'all-machines') {
                    // The machine endpoint is tricky and might fail if the ID format is unexpected
                    try {
                        // FIXED: The machine endpoint uses a numeric ID, which corresponds to the base item's ID.
                        const machineData = await pokemonAPI.fetchMachineDetails(baseData.id);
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
    if (error) return <div className="text-red-400 text-center text-xl mt-20">Error: {error}</div>;
    if (!itemData) return <div className="text-gray-400 text-center text-xl mt-20">No Item data found</div>;

    const { name, category, generation, cost, fling_power, effect_entries, flavor_text_entries, sprites, held_by_pokemon } = itemData;

    const effectEntry = effect_entries?.find(entry => entry.language.name === 'en');
    const flavorTextEntry = flavor_text_entries?.find(entry => entry.language.name === 'en');
    const accentColor = 'yellow';

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 text-cyan-300 hover:text-cyan-100 mb-4 transition-colors">
                <ArrowLeft size={20} />
                Back
            </button>

            <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/10">
                <header className={`text-center mb-8 p-6 rounded-xl bg-${accentColor}-500 bg-opacity-20 flex flex-col sm:flex-row items-center justify-center gap-4`}>
                    {sprites?.default && <img src={sprites.default} alt={name} className="w-20 h-20 object-contain drop-shadow-lg" />}
                    <div>
                        <h1 className={`text-4xl md:text-6xl font-bold capitalize tracking-tight text-${accentColor}-300`}>{formatName(name)}</h1>
                        <div className="flex items-center justify-center gap-4 mt-2 text-gray-300">
                            {category?.name && <p className="capitalize">Category: {formatName(category.name)}</p>}
                            {generation?.name && <p className="capitalize">Introduced: {formatName(generation.name)}</p>}
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* --- Left Column: Stats & Specialized Data --- */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white/5 p-4 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-4 text-center">Item Stats</h3>
                            <div className="flex gap-4">
                                <StatPill icon={DollarSign} label="Cost" value={cost > 0 ? cost.toLocaleString() : 'N/A'} />
                                <StatPill icon={Zap} label="Fling Power" value={fling_power || '—'} />
                            </div>
                        </div>

                        {/* NEW: Conditional UI for Berries */}
                        {extraData && category.name === 'berries' && (
                            <div className="bg-white/5 p-4 rounded-xl space-y-4 animate-fade-in">
                                <h3 className="font-bold text-white text-2xl flex items-center gap-2"><Leaf /> Berry Details</h3>
                                <StatPill icon={BarChart} label="Firmness" value={formatName(extraData.firmness.name)} />
                                <div className="bg-black/20 p-4 rounded-lg">
                                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-2">Flavors</h4>
                                    <BerryFlavorsChart flavors={extraData.flavors} />
                                </div>
                            </div>
                        )}

                        {/* NEW: Conditional UI for Machines */}
                        {extraData && category.name === 'all-machines' && (
                            <div className="bg-white/5 p-4 rounded-xl space-y-4 animate-fade-in">
                                <h3 className="font-bold text-white text-2xl flex items-center gap-2"><Cog /> Machine Details</h3>
                                <div onClick={() => gotoMove(extraData.move.name)} className="bg-black/20 p-4 rounded-lg cursor-pointer hover:bg-black/40">
                                    <h4 className="text-sm font-semibold text-gray-400 uppercase mb-1">Teaches Move</h4>
                                    <p className="text-2xl font-bold text-white capitalize flex items-center gap-2"><Swords /> {formatName(extraData.move.name)}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* --- Right Column: Descriptions & Held By --- */}
                    <div className="lg:col-span-3 space-y-6">
                        <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2"><Sparkles /> Effect</h3>
                            <p className="text-gray-300 leading-relaxed">{effectEntry ? effectEntry.effect : 'No detailed effect description available.'}</p>
                            {effectEntry?.short_effect && <p className="text-gray-400 mt-3 text-sm italic pl-2 border-l-2 border-white/20">{effectEntry.short_effect}</p>}
                        </div>
                        <div className="bg-white/5 p-6 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2"><BookOpen /> Lore</h3>
                            <p className="text-gray-300 italic leading-relaxed">{flavorTextEntry ? flavorTextEntry.flavor_text : 'No flavor text available for this item.'}</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl">
                            <h3 className="font-bold text-white text-2xl mb-3 flex items-center gap-2"><Users /> Held By Pokémon</h3>
                            {held_by_pokemon && held_by_pokemon.length > 0 ? (
                                <div className="max-h-60 overflow-y-auto pr-2 flex flex-wrap gap-2">
                                    {held_by_pokemon.map(({ pokemon }) => (
                                        <span key={pokemon.name} onClick={() => gotoPokemon(pokemon.name)} className="bg-black/20 hover:bg-black/40 text-gray-200 px-3 py-1 rounded-full text-sm font-medium capitalize cursor-pointer transition-colors">{formatName(pokemon.name)}</span>
                                    ))}
                                </div>
                            ) : <p className="text-gray-400 text-sm">This item is not held by any Pokémon in the wild.</p>}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ItemInfoPage;
