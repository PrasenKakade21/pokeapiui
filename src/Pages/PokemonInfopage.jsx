import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Zap, Shield, Swords, Layers, Gamepad2, Image as ImageIcon, ArrowLeft, HeartPulse, Weight, Ruler, Droplets, MapPin, Package, Leaf, Download, X, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

import { getTypeColor, formatName } from '../Utility/Utlity';
import pokemonAPI from '../API/pokemonAPI';
import useNav from '../Hooks/useNav';

import { LoadingSpinner } from '../Components/LoadingSpinner';
import { StatBar } from '../Infopage/StatBar';
import { MoveItem } from '../Infopage/MoveItem';
import { SpriteViewerModal } from '../Components/SpriteViewer';
// --- Reusable Sub-components ---

// Helper functions
const fetchFromUrl = async (url) => {
    if (!url) return null;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Network error while fetching from ${url}`);
    return response.json();
};

const getGenderRatio = (rate) => {
    if (rate === -1) return "Genderless";
    const femaleChance = (rate / 8) * 100;
    const maleChance = 100 - femaleChance;
    return `♀ ${femaleChance}% / ♂ ${maleChance}%`;
};

// --- Main Page Component ---
const PokemonInfoPage = () => {
    const { id } = useParams();
    const { goBack, gotoType, gotoAbility } = useNav();
    const [activeTab, setActiveTab] = useState('stats');
    const [viewerSprite, setViewerSprite] = useState(null);

    // State management
    const [pokemon, setPokemon] = useState(null);
    const [species, setSpecies] = useState(null);
    const [locations, setLocations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Data fetching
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
    if (error) return <div className="text-red-400 text-center text-xl mt-20">Error: {error}</div>;
    if (!pokemon || !species) return <div className="text-gray-400 text-center text-xl mt-20">No Pokémon data found.</div>;

    // --- Dynamic UI Data ---
    const primaryType = pokemon.types[0].type.name;
    const typeColor = getTypeColor(primaryType);
    const mainSprite = pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
    const flavorText = species.flavor_text_entries.find(e => e.language.name === 'en')?.flavor_text.replace(/[\n\f]/g, ' ');
    const genus = species.genera.find(g => g.language.name === 'en')?.genus;

    const otherSprites = Object.entries(pokemon.sprites || {})
        .filter(([key, value]) => typeof value === 'string' && value && !key.startsWith('other') && !key.startsWith('versions'))
        .map(([key, value]) => ({ name: formatName(key), url: value }));
        
    const versionSprites = pokemon.sprites?.versions ? Object.entries(pokemon.sprites.versions)
        .flatMap(([generation, games]) => 
            Object.entries(games).flatMap(([game, sprites]) =>
                Object.entries(sprites)
                .filter(([, spriteUrl]) => typeof spriteUrl === 'string' && spriteUrl)
                .map(([spriteType, spriteUrl]) => ({
                    name: `${formatName(generation)} / ${formatName(game)} / ${formatName(spriteType)}`,
                    url: spriteUrl
                }))
            )
        ) : [];
    const combinedSprites = [...otherSprites, ...versionSprites].filter(s => s.url);


    const TabButton = ({ tabName, icon, label }) => (
        <button
            onClick={() => setActiveTab(tabName)}
            className={`flex-1 flex items-center justify-center gap-2 p-3 text-sm sm:text-base font-semibold border-b-4 transition-all duration-300 ${activeTab === tabName
                    ? `${typeColor.replace('bg-', 'border-')} text-white`
                    : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
        >
            {icon}
            <span className="hidden sm:inline">{label}</span>
        </button>
    );

    return (
        <>
            <SpriteViewerModal 
                sprite={viewerSprite} 
                pokemonName={pokemon.name} 
                onClose={() => setViewerSprite(null)} 
            />

            <div className="w-full max-w-6xl mx-auto p-4">
                <button onClick={goBack} className="flex items-center gap-2 text-cyan-300 hover:text-cyan-100 mb-4 transition-colors">
                    <ArrowLeft size={20} />
                    Back to Explorer
                </button>

                <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/10">
                    <header className="text-center mb-6">
                        <span className={`font-bold text-2xl ${typeColor.replace('bg-', 'text-')}`}>#{pokemon.id.toString().padStart(4, '0')}</span>
                        <h1 className="text-5xl md:text-7xl font-bold capitalize tracking-tight text-white">{formatName(pokemon.name)}</h1>
                        <h2 className="text-2xl text-gray-300 capitalize">{genus}</h2>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* --- Left Column: Vitals --- */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className={`relative p-4 rounded-xl flex justify-center items-center ${typeColor} bg-opacity-20`}>
                                <img src={mainSprite} alt={pokemon.name} className="h-64 w-64 object-contain drop-shadow-2xl" />
                            </div>
                            
                            <div className="bg-white/5 p-4 rounded-xl">
                                <h3 className="font-bold text-white text-xl mb-3">Types</h3>
                                <div className="flex gap-2">
                                    {pokemon.types.map(({ type }) => (
                                        <div key={type.name} onClick={() => gotoType(type.name)}
                                            className={`flex-1 text-center font-bold text-white py-2 rounded-lg capitalize cursor-pointer ${getTypeColor(type.name)}`}>
                                            {formatName(type.name)}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl">
                            <h3 className="font-bold text-white text-xl mb-3">Abilities</h3>
                                <div className="space-y-2">
                                {pokemon.abilities.map(({ ability, is_hidden }) => (
                                    <div key={ability.name} onClick={() => gotoAbility(ability.name)}
                                            className="text-white capitalize bg-black/20 p-2 rounded-md flex justify-between items-center cursor-pointer hover:bg-black/40">
                                        {formatName(ability.name)}
                                        {is_hidden && <span className="text-xs font-bold text-purple-300 bg-purple-500/30 px-2 py-1 rounded-full">Hidden</span>}
                                    </div>
                                ))}
                                </div>
                            </div>

                        </div>

                        {/* --- Right Column: Tabs --- */}
                        <div className="lg:col-span-2 bg-white/5 rounded-xl p-1 sm:p-4">
                            <nav className="flex bg-black/20 rounded-t-lg overflow-hidden">
                                <TabButton tabName="stats" icon={<HeartPulse size={18} />} label="Base Stats" />
                                <TabButton tabName="info" icon={<Layers size={18} />} label="Info" />
                                <TabButton tabName="moves" icon={<Swords size={18} />} label="Moves" />
                                <TabButton tabName="sprites" icon={<ImageIcon size={18} />} label="Sprites" />
                            </nav>

                            <div className="p-4 min-h-[400px]">
                                {/* --- Stats Tab --- */}
                                {activeTab === 'stats' && (
                                    <div className="space-y-3 animate-fade-in">
                                        <h3 className="font-bold text-white text-xl mb-3">Pokédex Entry</h3>
                                        <p className="text-gray-300 text-sm leading-relaxed mb-6">{flavorText}</p>
                                        <h3 className="font-bold text-white text-xl mb-3">Base Stats</h3>
                                        {pokemon.stats.map(s => <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} typeColor={primaryType} />)}
                                        <div className="flex justify-between font-bold text-white pt-3 border-t-2 border-white/10">
                                            <span>TOTAL</span>
                                            <span>{pokemon.stats.reduce((total, s) => total + s.base_stat, 0)}</span>
                                        </div>
                                    </div>
                                )}
                                
                                {/* --- Info Tab --- */}
                                {activeTab === 'info' && (
                                    <div className="space-y-4 text-white animate-fade-in">
                                        <div className="grid grid-cols-2 gap-4">
                                        <InfoPill icon={<Ruler size={18}/>} label="Height" value={`${pokemon.height / 10} m`} />
                                        <InfoPill icon={<Weight size={18}/>} label="Weight" value={`${pokemon.weight / 10} kg`} />
                                        <InfoPill icon={<Droplets size={18}/>} label="Gender" value={getGenderRatio(species.gender_rate)} />
                                        <InfoPill icon={<Leaf size={18}/>} label="Growth Rate" value={formatName(species.growth_rate.name)} />
                                        </div>
                                        <InfoPill label="Egg Groups" value={species.egg_groups.map(g => formatName(g.name)).join(', ')} />
                                        <InfoPill icon={<Package size={18}/>} label="Held Items" value={pokemon.held_items.length > 0 ? pokemon.held_items.map(i => formatName(i.item.name)).join(', ') : 'None'} />
                                        <InfoPill icon={<MapPin size={18}/>} label="Habitat" value={species.habitat ? formatName(species.habitat.name) : 'Unknown'} />
                                        <div>
                                            <h4 className="font-bold text-lg mb-2 mt-4">Location Encounters</h4>
                                            {locations && locations.length > 0 ? (
                                                <div className="max-h-32 overflow-y-auto bg-black/20 p-2 rounded-md text-sm space-y-1">
                                                    {locations.map(loc => <p key={loc.location_area.name} className="capitalize">{formatName(loc.location_area.name)}</p>)}
                                                </div>
                                            ) : <p className="text-sm text-gray-400">Not found in the wild in primary game versions.</p>}
                                        </div>
                                    </div>
                                )}

                                {/* --- Moves Tab --- */}
                                {activeTab === 'moves' && <div className="animate-fade-in"><MoveItem moves={pokemon.moves} /></div>}

                                {/* --- Sprites Tab --- */}
                                {activeTab === 'sprites' && (
                                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-4 gap-2 max-h-[420px] overflow-y-auto animate-fade-in pr-2">
                                        {combinedSprites.map(sprite => (
                                            <div 
                                                key={sprite.name} 
                                                className="bg-black/20 p-2 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:bg-black/40 transition-colors"
                                                onClick={() => setViewerSprite(sprite)}
                                            >
                                                <img src={sprite.url} alt={sprite.name} className="w-20 h-20 object-contain"/>
                                                <p className="text-xs text-gray-400 mt-1 capitalize">{sprite.name}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

// Small component for consistent info pills
const InfoPill = ({ icon, label, value }) => (
  <div className="bg-black/20 p-3 rounded-lg">
    <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold uppercase">
      {icon} {label}
    </div>
    <div className="font-bold capitalize text-base text-white mt-1">{value}</div>
  </div>
);


export default PokemonInfoPage;
