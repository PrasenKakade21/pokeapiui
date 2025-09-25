import {getTypeColor,getPokemonImageUrl,formatName, AccordionItem} from '../Utility/Utlity'

export const StatBar = ({ name, value, maxValue = 255 }) => {
  const percentage = (value / maxValue) * 100;
  
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
          {formatName(name)}
        </span>
        <span className="text-sm font-bold text-gray-900 dark:text-white">
          {value}
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5"> {/* Increased height slightly */}
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${Math.min(percentage, 100)}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax={maxValue}
          aria-label={`${formatName(name)} stat: ${value}`}
        ></div>
      </div>
    </div>
  );
};
