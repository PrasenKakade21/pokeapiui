import React, { useState, useEffect } from 'react';

// Main App component
function App() {
  // State to store the initial list of Pokémon (e.g., first 20)
  const [pokemonList, setPokemonList] = useState([]);
  // State to store Pokémon results after a search/filter
  const [filteredPokemonList, setFilteredPokemonList] = useState([]);
  // State to manage the value of the direct search input
  const [searchTerm, setSearchTerm] = useState('');
  // State to store the name of the currently selected Pokémon for detail view
  const [selectedPokemonName, setSelectedPokemonName] = useState(null);
  // State to store the detailed data of the selected Pokémon
  const [pokemonDetails, setPokemonDetails] = useState(null);
  // State to manage general loading status for initial load
  const [isLoading, setIsLoading] = useState(true);
  // State to manage loading status for searches/filters
  const [isSearching, setIsSearching] = useState(false);
  // State to store any error messages
  const [error, setError] = useState(null);
  // State to indicate if a search/filter has been performed (to show filtered list or initial list)
  const [hasSearched, setHasSearched] = useState(false);

  // States for filter dropdowns
  const [typesList, setTypesList] = useState([]);
  const [abilitiesList, setAbilitiesList] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [selectedAbility, setSelectedAbility] = useState('');

  // useEffect hook to fetch initial list of Pokémon and filter options when the component mounts
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Fetch initial 20 Pokémon
        const pokemonResponse = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        if (!pokemonResponse.ok) {
          throw new Error(`HTTP error! status: ${pokemonResponse.status} for initial Pokémon.`);
        }
        const pokemonData = await pokemonResponse.json();
        setPokemonList(pokemonData.results);
        setFilteredPokemonList(pokemonData.results); // Initially, filtered list is the same as initial

        // Fetch all types for the dropdown
        const typesResponse = await fetch('https://pokeapi.co/api/v2/type');
        if (!typesResponse.ok) {
          throw new Error(`HTTP error! status: ${typesResponse.status} for types.`);
        }
        const typesData = await typesResponse.json();
        setTypesList(typesData.results);

        // Fetch all abilities for the dropdown
        const abilitiesResponse = await fetch('https://pokeapi.co/api/v2/ability?limit=300'); // Increased limit to get more abilities
        if (!abilitiesResponse.ok) {
          throw new Error(`HTTP error! status: ${abilitiesResponse.status} for abilities.`);
        }
        const abilitiesData = await abilitiesResponse.json();
        setAbilitiesList(abilitiesData.results);

      } catch (e) {
        console.error("Failed to fetch initial data:", e);
        setError("Failed to load initial data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, []); // Empty dependency array means this effect runs once on mount

  // Function to fetch details for a single Pokémon
  const fetchPokemonDetails = async (name) => {
    setIsSearching(true);
    setError(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
      if (!response.ok) {
        throw new Error(`Pokémon "${name}" not found.`);
      }
      const data = await response.json();
      setPokemonDetails(data);
      setSelectedPokemonName(name); // Set the selected Pokémon to display details
      setHasSearched(true); // Indicate a search was performed
      // Clear filters and search term when viewing details
      setSelectedType('');
      setSelectedAbility('');
      setSearchTerm('');
    } catch (e) {
      console.error("Failed to fetch Pokémon details:", e);
      setError(e.message);
      setPokemonDetails(null); // Clear details on error
      setSelectedPokemonName(null); // No Pokémon selected
      setFilteredPokemonList([]); // Clear filtered list if direct search failed
    } finally {
      setIsSearching(false);
    }
  };

  // Function to fetch Pokémon by type
  const fetchPokemonByType = async (type) => {
    setIsSearching(true);
    setError(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/type/${type.toLowerCase()}`);
      if (!response.ok) {
        throw new Error(`Type "${type}" not found.`);
      }
      const data = await response.json();
      // The API returns an array of objects with pokemon.pokemon.name and pokemon.pokemon.url
      const typePokemon = data.pokemon.map(p => p.pokemon);
      setFilteredPokemonList(typePokemon);
      setSelectedPokemonName(null); // Ensure not in detail view
      setPokemonDetails(null); // Clear details
      setHasSearched(true); // Indicate a search was performed
    } catch (e) {
      console.error("Failed to fetch Pokémon by type:", e);
      setError(e.message);
      setFilteredPokemonList([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Function to fetch Pokémon by ability
  const fetchPokemonByAbility = async (ability) => {
    setIsSearching(true);
    setError(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/ability/${ability.toLowerCase()}`);
      if (!response.ok) {
        throw new Error(`Ability "${ability}" not found.`);
      }
      const data = await response.json();
      // The API returns an array of objects with pokemon.pokemon.name and pokemon.pokemon.url
      const abilityPokemon = data.pokemon.map(p => p.pokemon);
      setFilteredPokemonList(abilityPokemon);
      setSelectedPokemonName(null); // Ensure not in detail view
      setPokemonDetails(null); // Clear details
      setHasSearched(true); // Indicate a search was performed
    } catch (e) {
      console.error("Failed to fetch Pokémon by ability:", e);
      setError(e.message);
      setFilteredPokemonList([]);
    } finally {
      setIsSearching(false);
    }
  };

  // Handle direct Pokémon name search
  const handleDirectSearch = () => {
    if (searchTerm.trim() === '') {
      setError("Please enter a Pokémon name for direct search.");
      setFilteredPokemonList(pokemonList); // Reset to initial list if search term is empty
      setSelectedPokemonName(null);
      setPokemonDetails(null);
      setHasSearched(false);
      return;
    }
    fetchPokemonDetails(searchTerm);
    setSelectedType(''); // Clear filters when direct searching
    setSelectedAbility(''); // Clear filters when direct searching
  };

  // Handle change in Type dropdown
  const handleTypeChange = (e) => {
    const type = e.target.value;
    setSelectedType(type);
    setSelectedAbility(''); // Clear ability filter when type is selected
    setSearchTerm(''); // Clear direct search term
    setError(null); // Clear previous errors

    if (type) {
      fetchPokemonByType(type);
    } else {
      // If "All Types" is selected, show initial list
      setFilteredPokemonList(pokemonList);
      setSelectedPokemonName(null);
      setPokemonDetails(null);
      setHasSearched(false);
    }
  };

  // Handle change in Ability dropdown
  const handleAbilityChange = (e) => {
    const ability = e.target.value;
    setSelectedAbility(ability);
    setSelectedType(''); // Clear type filter when ability is selected
    setSearchTerm(''); // Clear direct search term
    setError(null); // Clear previous errors

    if (ability) {
      fetchPokemonByAbility(ability);
    } else {
      // If "All Abilities" is selected, show initial list
      setFilteredPokemonList(pokemonList);
      setSelectedPokemonName(null);
      setPokemonDetails(null);
      setHasSearched(false);
    }
  };

  // Handle click on a Pokémon name in a list to show details
  const handlePokemonClick = (pokemonName) => {
    fetchPokemonDetails(pokemonName);
  };

  // Handle back button click from detail view
  const handleBackToList = () => {
    setSelectedPokemonName(null);
    setPokemonDetails(null);
    setSearchTerm(''); // Clear search term
    setSelectedType(''); // Clear selected type
    setSelectedAbility(''); // Clear selected ability
    setFilteredPokemonList(pokemonList); // Reset to initial list
    setHasSearched(false);
    setError(null);
  };

  // Component to render Pokémon details
  const PokemonDetail = ({ pokemon, onBack }) => (
    <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl border-4 border-yellow-400">
      <button
        onClick={onBack}
        className="mb-6 px-6 py-2 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700 transition-colors duration-200 flex items-center justify-center text-lg"
      >
        <svg
          className="w-6 h-6 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          ></path>
        </svg>
        Back to Explorer
      </button>
      <h2 className="text-4xl font-extrabold text-center text-red-700 mb-6 tracking-wider capitalize">
        {pokemon.name} <span className="text-gray-600">#{pokemon.id}</span>
      </h2>
      <div className="flex justify-center mb-8">
        <img
          src={pokemon.sprites.front_default || `https://placehold.co/250x250/cccccc/ffffff?text=${pokemon.name}`}
          alt={pokemon.name}
          className="w-64 h-64 object-contain rounded-full bg-yellow-100 p-4 shadow-xl border-4 border-yellow-500"
          onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/250x250/cccccc/ffffff?text=${pokemon.name}` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3 border-b pb-2">Types:</h3>
          <div className="flex flex-wrap gap-3">
            {pokemon.types.map((typeInfo, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-blue-500 text-white text-lg font-medium rounded-full shadow-md transform hover:scale-105 transition-transform duration-200"
              >
                {typeInfo.type.name.charAt(0).toUpperCase() + typeInfo.type.name.slice(1)}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3 border-b pb-2">Abilities:</h3>
          <ul className="list-disc list-inside ml-4 space-y-1">
            {pokemon.abilities.map((abilityInfo, index) => (
              <li key={index} className="text-gray-700 text-lg capitalize">
                {abilityInfo.ability.name.replace('-', ' ')}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-200 col-span-1 md:col-span-2">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3 border-b pb-2">Base Stats:</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {pokemon.stats.map((statInfo, index) => (
              <div key={index} className="flex flex-col items-center bg-blue-100 p-3 rounded-md shadow-sm border border-blue-200">
                <span className="font-medium text-blue-800 text-sm capitalize mb-1">
                  {statInfo.stat.name.replace('-', ' ')}:
                </span>
                <span className="text-blue-700 font-bold text-xl">
                  {statInfo.base_stat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 to-yellow-500 flex flex-col items-center justify-center p-4 font-sans">
      {selectedPokemonName && pokemonDetails ? (
        // Render detailed view if a Pokémon is selected and details are loaded
        <PokemonDetail pokemon={pokemonDetails} onBack={handleBackToList} />
      ) : (
        // Render list view with search bar and filters
        <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-4xl border-4 border-red-600">
          <h1 className="text-5xl font-extrabold text-center text-red-700 mb-8 tracking-tighter drop-shadow-lg">
            PokéExplorer
          </h1>

          {/* Search Bar and Filters Section */}
          <div className="flex flex-col md:flex-row items-center justify-center mb-8 gap-4">
            {/* Direct Search Bar */}
            <div className="flex w-full md:w-1/2">
              <input
                type="text"
                placeholder="Search Pokémon by name..."
                className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => { if (e.key === 'Enter') handleDirectSearch(); }}
              />
              <button
                onClick={handleDirectSearch}
                className="px-6 py-3 bg-red-600 text-white rounded-r-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 font-semibold"
              >
                Go!
              </button>
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-col sm:flex-row w-full md:w-1/2 gap-4">
              <select
                className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 text-lg bg-white"
                value={selectedType}
                onChange={handleTypeChange}
              >
                <option value="">Filter by Type</option>
                {typesList.map((type) => (
                  <option key={type.name} value={type.name} className="capitalize">
                    {type.name}
                  </option>
                ))}
              </select>

              <select
                className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 text-lg bg-white"
                value={selectedAbility}
                onChange={handleAbilityChange}
              >
                <option value="">Filter by Ability</option>
                {abilitiesList.map((ability) => (
                  <option key={ability.name} value={ability.name} className="capitalize">
                    {ability.name.replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isLoading || isSearching ? (
            <div className="flex flex-col justify-center items-center h-48">
              <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-red-500"></div>
              <p className="mt-4 text-gray-600 text-xl font-medium">
                {isLoading ? 'Loading the PokéWorld...' : 'Catching Pokémon...'}
              </p>
            </div>
          ) : error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-center text-lg" role="alert">
              <strong className="font-bold">Oops!</strong>
              <span className="block sm:inline"> {error}</span>
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {(hasSearched ? filteredPokemonList : pokemonList).length > 0 ? (
                (hasSearched ? filteredPokemonList : pokemonList).map((pokemon) => (
                  <li
                    key={pokemon.name} // Use pokemon.name as key as it's unique
                    className="bg-yellow-100 p-4 rounded-lg shadow-md hover:bg-yellow-200 transition-colors duration-200 flex flex-col items-center justify-center cursor-pointer border-2 border-yellow-400 transform hover:scale-105"
                    onClick={() => handlePokemonClick(pokemon.name)}
                  >
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split('/').slice(-2, -1)[0]}.png`}
                      alt={pokemon.name}
                      className="w-20 h-20 object-contain mb-2"
                      onError={(e) => { e.target.onerror = null; e.target.src=`https://placehold.co/80x80/cccccc/ffffff?text=${pokemon.name.charAt(0).toUpperCase()}` }}
                    />
                    <span className="text-lg font-bold text-red-700 capitalize text-center">
                      {pokemon.name}
                    </span>
                  </li>
                ))
              ) : (
                <p className="text-center text-gray-600 col-span-full text-xl">No Pokémon found for your criteria. Try a different search or filter!</p>
              )}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
