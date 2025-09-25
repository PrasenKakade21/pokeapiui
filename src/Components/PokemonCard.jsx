import { getPokemonImageUrl,formatName } from "../Utility/Utlity";

getPokemonImageUrl
export const PokemonCard = ({ pokemon, onClick }) => (
  <li
    className="bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-gray-700 dark:to-gray-800 p-4 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center cursor-pointer border-2 border-yellow-400 dark:border-blue-500 transform hover:scale-105 hover:rotate-1"
    onClick={() => onClick(pokemon.name)}
    role="button"
    tabIndex={0}
    onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(pokemon.name); }}
  >
    <div className="relative mb-3">
      <img
        src={getPokemonImageUrl(pokemon)}
        alt={pokemon.name}
        className="w-24 h-24 object-contain filter drop-shadow-lg" // Increased size
        onError={(e) => { 
          e.target.onerror = null; 
          e.target.src = `https://placehold.co/96x96/cccccc/ffffff?text=${pokemon.name.charAt(0).toUpperCase()}`;
        }}
      />
      {/* <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 dark:bg-blue-500 rounded-full animate-pulse"></div> */}
    </div>
    <span className="text-lg font-bold text-red-700 dark:text-blue-300 capitalize text-center">
      {formatName(pokemon.name)}
    </span>
  </li>
);
