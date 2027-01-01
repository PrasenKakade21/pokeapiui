import PlayBall from '../Components/PlayBall';
import SunRise from '../Components/SunRise';
import { useT } from '../i18n/translate';
import DexCard from '../Components/DexCard';
import SearchSelect from '../Components/SearchSelect';
import SearchSuggest from '../Components/SearchSuggest';
import React, { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { ErrorMessage } from '../Components/ErrorMessage';
import useNav from '../Hooks/useNav';

// Import the local JSON file for the full Pokémon index
import fullPokemonIndex from '../data/pokemonIndex.json';

// --- Main Home Page Component ---
function Home() {
  const t = useT();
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
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 text-dex-ink">
            <div className="on-sky text-center py-6 sm:py-12">
                <h1 className="text-4xl sm:text-7xl font-extrabold text-dex-red-dark mb-3 tracking-tighter">
                    Pokédex Network
                </h1>
                <p className="text-lg text-neutral-700 max-w-2xl mx-auto">
                    {t('Your ultimate portal to explore, discover, and learn about every Pokémon in the universe.')}
                </p>
            </div>

            <div className="relative md:sticky md:top-4 z-20 bg-dex-screen p-4 rounded-2xl border border-dex-ink/15 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative w-full md:flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-600" />
                    <SearchSuggest
                        placeholder={t('Live search for any Pokémon...')}
                        aria-label={t('Search Pokémon')}
                        value={searchTerm}
                        onChange={handleSearchChange}
                        onPick={gotoPokemon}
                        suggestions={fullPokemonIndex.map(p => ({ value: p.name, label: formatName(p.name) }))}
                        className="w-full bg-dex-panel/60 rounded-lg pl-12 pr-4 py-3 text-dex-ink placeholder:text-neutral-600 border border-transparent focus:border-dex-blue focus:ring-0 transition"
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <SearchSelect
                        value={selectedType}
                        onChange={(value) => handleFilterChange('type', value)}
                        placeholder="All Types"
                        options={typesList.map(t => ({ value: t.name, label: formatName(t.name) }))}
                        className="flex-1 md:w-44 md:flex-none"
                    />
                    <SearchSelect
                        value={selectedAbility}
                        onChange={(value) => handleFilterChange('ability', value)}
                        placeholder="All Abilities"
                        options={abilitiesList.map(a => ({ value: a.name, label: formatName(a.name) }))}
                        alignRight
                        className="flex-1 md:w-52 md:flex-none"
                    />
                </div>
            </div>
            <SunRise />
            <PlayBall />

            {isLoading && <div className="w-full flex justify-center py-20"><LoadingSpinner message="Loading Pokédex..." /></div>}
            {error && <ErrorMessage error={error} />}
            
            {!isLoading && !error && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
                        {listToDisplay.map(pokemon => (
                            <DexCard key={pokemon.name} pokemon={pokemon} />
                        ))}
                    </div>

                    {listToDisplay.length === 0 && !isFiltering && (
                        <div className="on-sky text-center py-20">
                            <h3 className="text-2xl font-bold">{t('No Pokémon Found')}</h3>
                            <p>{t('Your search or filter returned no results.')}</p>
                        </div>
                    )}
                    
                    {isFiltering && <div className="w-full flex justify-center py-10"><LoadingSpinner message="Searching..." /></div>}

                    {/* Load More button should only show when not searching and when filters are not active */}
                    {nextUrl && !isFiltering && !searchTerm && !selectedType && !selectedAbility && (
                        <div className="mt-10 text-center">
                            <button onClick={handleLoadMore} className="bg-dex-red text-white font-bold px-8 py-3 rounded-lg hover:bg-dex-red-dark transition-colors">
                                {t('Load More Pokémon')}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default Home;
