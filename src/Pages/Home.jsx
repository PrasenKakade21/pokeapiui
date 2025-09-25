import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { ErrorMessage } from '../Components/ErrorMessage';
import useNav from '../Hooks/useNav';

// Import the local JSON file for the full Pokémon index
import fullPokemonIndex from '../data/pokemonIndex.json';

// --- Reusable Sub-components for the Home Page ---

// UPDATED: PokemonCard now lazy-loads its image
const PokemonCard = ({ pokemon, onPokemonClick }) => {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    const pokemonId = pokemon.url.split('/').slice(-2, -1)[0];
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // When the entry is intersecting (visible), update state
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Stop observing the element once it's visible to save resources
                    observer.unobserve(cardRef.current);
                }
            },
            {
                // Load the image 200px before it enters the viewport
                rootMargin: '200px',
            }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        // Cleanup observer on component unmount
        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div
            ref={cardRef}
            onClick={() => onPokemonClick(pokemon.name)}
            className="group relative aspect-[3/4] bg-white/5 p-4 rounded-2xl border border-white/10 shadow-lg cursor-pointer transition-all duration-300 hover:!scale-105 hover:bg-white/10 hover:border-cyan-400/50"
        >
            <div className="w-full h-full flex items-center justify-center">
                {isVisible ? (
                    <img
                        src={imageUrl}
                        alt={pokemon.name}
                        className="w-full h-auto drop-shadow-lg transition-transform duration-500 group-hover:scale-110 animate-fade-in"
                        loading="lazy"
                    />
                ) : (
                    // Placeholder while the image is not visible/loading
                    <div className="w-24 h-24 bg-black/20 rounded-full animate-pulse"></div>
                )}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                <p className="text-sm font-bold text-cyan-300">#{pokemonId.toString().padStart(4, '0')}</p>
                <h3 className="text-xl font-extrabold text-white capitalize tracking-tight truncate">{formatName(pokemon.name)}</h3>
            </div>
        </div>
    );
};

// --- Main Home Page Component ---
function Home() {
    const { gotoPokemon } = useNav();

    // State Management
    const [masterList, setMasterList] = useState([]); // For filters & pagination
    const [nextUrl, setNextUrl] = useState(null);
    
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedAbility, setSelectedAbility] = useState('');

    const [typesList, setTypesList] = useState([]);
    const [abilitiesList, setAbilitiesList] = useState([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [isFiltering, setIsFiltering] = useState(false);
    const [error, setError] = useState(null);

    // Initial data load
    useEffect(() => {
        const fetchInitialData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const [pokemonRes, typesData, abilitiesData] = await Promise.all([
                    pokemonAPI.fetchInitialPokemon(40),
                    pokemonAPI.fetchTypes(),
                    pokemonAPI.fetchAbilities(400),
                ]);
                setMasterList(pokemonRes.results);
                setNextUrl(pokemonRes.next);
                setTypesList(typesData.results);
                setAbilitiesList(abilitiesData.results.sort((a, b) => a.name.localeCompare(b.name)));
            } catch (e) {
                setError("Failed to initialize Pokédex. Please check your connection.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, []);
    
    // NEW: Live search results are calculated from the full index
    const searchResults = useMemo(() => {
        if (!searchTerm) return [];
        return fullPokemonIndex.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [searchTerm]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        // Clear filters when user starts typing a search term
        if (e.target.value) {
            setSelectedType('');
            setSelectedAbility('');
        }
    };

    // Handle filtering by Type or Ability
    const handleFilterChange = async (filterType, value) => {
        setSearchTerm(''); // Clear search term when a filter is applied
        if (filterType === 'type') {
            setSelectedType(value);
            setSelectedAbility('');
        } else {
            setSelectedAbility(value);
            setSelectedType('');
        }

        if (!value) {
            const initialRes = await pokemonAPI.fetchInitialPokemon(40);
            setMasterList(initialRes.results);
            setNextUrl(initialRes.next);
            return;
        }

        setIsFiltering(true);
        setError(null);
        try {
            const results = filterType === 'type'
                ? await pokemonAPI.fetchPokemonByType(value)
                : await pokemonAPI.fetchPokemonByAbility(value);
            setMasterList(results);
            setNextUrl(null);
        } catch (e) {
            setError(`Could not find Pokémon for that ${filterType}.`);
            setMasterList([]);
        } finally {
            setIsFiltering(false);
        }
    };

    // Handle loading more Pokémon
    const handleLoadMore = async () => {
        if (!nextUrl) return;
        setIsFiltering(true);
        try {
            const response = await fetch(nextUrl);
            const data = await response.json();
            setMasterList(prev => [...prev, ...data.results]);
            setNextUrl(data.next);
        } catch (e) {
            setError("Could not load more Pokémon.");
        } finally {
            setIsFiltering(false);
        }
    };

    // Decide which list to display
    const listToDisplay = searchTerm ? searchResults : masterList;

    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 text-white">
            <div className="text-center py-10 sm:py-16">
                <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-3 tracking-tighter">
                    Pokédex Network
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                    Your ultimate portal to explore, discover, and learn about every Pokémon in the universe.
                </p>
            </div>

            <div className="sticky top-4 z-10 bg-gray-800/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative w-full md:flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Live search for any Pokémon..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="w-full bg-black/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-gray-400 border border-transparent focus:border-cyan-400 focus:ring-0 transition"
                        list="pokemon-suggestions"
                    />
                    <datalist id="pokemon-suggestions">
                        {fullPokemonIndex.map(p => <option key={p.name} value={formatName(p.name)} />)}
                    </datalist>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select value={selectedType} onChange={(e) => handleFilterChange('type', e.target.value)} className="bg-black/20 rounded-lg px-4 py-3 text-white border border-transparent focus:border-cyan-400 focus:ring-0 w-full">
                        <option value="">All Types</option>
                        {typesList.map(t => <option key={t.name} value={t.name}>{formatName(t.name)}</option>)}
                    </select>
                    <select value={selectedAbility} onChange={(e) => handleFilterChange('ability', e.target.value)} className="bg-black/20 rounded-lg px-4 py-3 text-white border border-transparent focus:border-cyan-400 focus:ring-0 w-full">
                        <option value="">All Abilities</option>
                        {abilitiesList.map(a => <option key={a.name} value={a.name}>{formatName(a.name)}</option>)}
                    </select>
                </div>
            </div>

            {isLoading && <div className="w-full flex justify-center py-20"><LoadingSpinner message="Loading Pokédex..." /></div>}
            {error && <ErrorMessage error={error} />}
            
            {!isLoading && !error && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {listToDisplay.map(pokemon => (
                            <PokemonCard key={pokemon.name} pokemon={pokemon} onPokemonClick={gotoPokemon} />
                        ))}
                    </div>

                    {listToDisplay.length === 0 && !isFiltering && (
                        <div className="text-center py-20 text-gray-400">
                            <h3 className="text-2xl font-bold">No Pokémon Found</h3>
                            <p>Your search or filter returned no results.</p>
                        </div>
                    )}
                    
                    {isFiltering && <div className="w-full flex justify-center py-10"><LoadingSpinner message="Searching..." /></div>}

                    {/* Load More button should only show when not searching and when filters are not active */}
                    {nextUrl && !isFiltering && !searchTerm && !selectedType && !selectedAbility && (
                        <div className="mt-10 text-center">
                            <button onClick={handleLoadMore} className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
                                Load More Pokémon
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Home;
