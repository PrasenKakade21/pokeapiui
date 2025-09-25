import { PokemonCard } from "./PokemonCard";
export const PokemonList = ({ pokemonList, filteredPokemonList, hasSearched, onPokemonClick }) => {
  const displayList = hasSearched ? filteredPokemonList : pokemonList;
  
  if (displayList.length === 0 && hasSearched) { // Show message only if a search/filter resulted in no Pokemon
    return (
      <div className="text-center text-gray-600 dark:text-gray-300 col-span-full text-xl py-8">
        <div className="text-6xl mb-4">🔍</div>
        <p>No Pokémon found for your criteria!</p>
        <p className="text-sm mt-2">Try a different search or filter.</p>
      </div>
    );
  }
  if (displayList.length === 0 && !hasSearched && pokemonList.length > 0) {
      // This case means initial load might still be happening or something went wrong with initial load.
      // If pokemonList is also 0, the LoadingSpinner or ErrorMessage should cover it.
      // If pokemonList has items, but displayList is 0 without search, it's an odd state.
      // For now, let's assume if pokemonList is populated, displayList will be too initially.
  }


  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"> {/* Added xl breakpoint */}
      {displayList.map((pokemon) => (
        <PokemonCard
          key={pokemon.name}
          pokemon={pokemon}
          onClick={onPokemonClick}
        />
      ))}
    </ul>
  );
};
