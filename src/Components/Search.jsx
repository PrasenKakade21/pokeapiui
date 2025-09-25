import { ImageOff, Search } from 'lucide-react';
import { formatName } from '../Utility/Utlity';
export const SearchBar = ({ searchTerm, onSearchChange, onSearch }) => (
  <div className="flex w-full md:w-1/2">
    <input
      type="text"
      placeholder="Search Pokémon by name..."
      className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:ring-2 focus:ring-red-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      onKeyPress={(e) => { if (e.key === 'Enter') onSearch(); }}
    />
    <button
      onClick={onSearch}
      className="px-6 py-3 bg-red-600 dark:bg-blue-600 text-white rounded-r-lg shadow-md hover:bg-red-700 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-blue-400 focus:ring-offset-2 transition-all duration-200 font-semibold flex items-center"
    >
      <Search size={20} className="mr-1" />
      Go!
    </button>
  </div>
);

export const FilterDropdowns = ({ 
  typesList, 
  abilitiesList, 
  selectedType, 
  selectedAbility, 
  onTypeChange, 
  onAbilityChange 
}) => (
  <div className="flex flex-col sm:flex-row w-full md:w-1/2 gap-4">
    <select
      className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white capitalize"
      value={selectedType}
      onChange={onTypeChange}
    >
      <option value="">Filter by Type</option>
      {typesList.map((type) => (
        <option key={type.name} value={type.name} className="capitalize">
          {formatName(type.name)}
        </option>
      ))}
    </select>

    <select
      className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white capitalize"
      value={selectedAbility}
      onChange={onAbilityChange}
    >
      <option value="">Filter by Ability</option>
      {abilitiesList.map((ability) => (
        <option key={ability.name} value={ability.name} className="capitalize">
          {formatName(ability.name)}
        </option>
      ))}
    </select>
  </div>
);
