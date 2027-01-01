import { useState } from "react";
import { Moon, Sun, Search, ArrowLeft, Zap, Shield, Briefcase, Swords, Layers, Gamepad2, Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';

export const AccordionItem = ({ title, icon, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const IconComponent = icon;

    return (
        <div className="bg-gray-50 dark:bg-amber-200 p-4 sm:p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-600 mb-4">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full text-left text-xl sm:text-2xl font-semibold text-gray-800 dark:text-stone-900 mb-2 focus:outline-none"
                aria-expanded={isOpen}
            >
                <div className="flex items-center">
                    {IconComponent && <IconComponent className="mr-2 h-6 w-6" />}
                    {title}
                </div>
                {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
            </button>
            {isOpen && <div className="mt-4 text-gray-700 dark:text-stone-800">{children}</div>}
        </div>
    );
};


export const getTypeColor = (type) => {
  const colors = {
    normal: 'bg-gray-400',
    fire: 'bg-red-500',
    water: 'bg-blue-500',
    electric: 'bg-yellow-400',
    grass: 'bg-green-500',
    ice: 'bg-blue-300',
    fighting: 'bg-red-700',
    poison: 'bg-purple-500',
    ground: 'bg-yellow-600',
    flying: 'bg-indigo-400',
    psychic: 'bg-pink-500',
    bug: 'bg-green-400',
    rock: 'bg-yellow-800',
    ghost: 'bg-purple-700',
    dragon: 'bg-indigo-700',
    dark: 'bg-amber-50',
    steel: 'bg-gray-500',
    fairy: 'bg-pink-300'
  };
  return colors[type] || 'bg-gray-400';
};

// Full class names on purpose: Tailwind cannot generate classes built at runtime.
const typeAccents = {
  normal: { tint: 'bg-gray-400/20', text: 'text-stone-800', border: 'border-gray-400' },
  fire: { tint: 'bg-red-500/20', text: 'text-red-800', border: 'border-red-500' },
  water: { tint: 'bg-blue-500/20', text: 'text-blue-800', border: 'border-blue-500' },
  electric: { tint: 'bg-yellow-200', text: 'text-amber-800', border: 'border-yellow-400' },
  grass: { tint: 'bg-green-500/20', text: 'text-green-800', border: 'border-green-500' },
  ice: { tint: 'bg-blue-300/20', text: 'text-blue-800', border: 'border-blue-300' },
  fighting: { tint: 'bg-red-700/30', text: 'text-red-800', border: 'border-red-700' },
  poison: { tint: 'bg-purple-500/20', text: 'text-purple-800', border: 'border-purple-500' },
  ground: { tint: 'bg-yellow-600/20', text: 'text-yellow-800', border: 'border-yellow-600' },
  flying: { tint: 'bg-indigo-400/20', text: 'text-indigo-800', border: 'border-indigo-400' },
  psychic: { tint: 'bg-pink-500/20', text: 'text-pink-800', border: 'border-pink-500' },
  bug: { tint: 'bg-green-400/20', text: 'text-green-800', border: 'border-green-400' },
  rock: { tint: 'bg-yellow-800/30', text: 'text-yellow-800', border: 'border-yellow-800' },
  ghost: { tint: 'bg-purple-700/30', text: 'text-purple-800', border: 'border-purple-700' },
  dragon: { tint: 'bg-indigo-700/30', text: 'text-indigo-800', border: 'border-indigo-700' },
  dark: { tint: 'bg-gray-800/20', text: 'text-stone-800', border: 'border-gray-500' },
  steel: { tint: 'bg-gray-500/20', text: 'text-stone-800', border: 'border-gray-500' },
  fairy: { tint: 'bg-pink-300/20', text: 'text-pink-800', border: 'border-pink-300' },
};

export const getTypeAccent = (type) => typeAccents[type] || typeAccents.normal;

export const getPokemonImageUrl = (pokemon) => {
  // Prefer official artwork if available, then default sprite
  if (pokemon.sprites?.other?.['official-artwork']?.front_default) {
    return pokemon.sprites.other['official-artwork'].front_default;
  }
  if (pokemon.sprites?.front_default) {
    return pokemon.sprites.front_default;
  }
  // Fallback for list view if URL is provided
  if (pokemon.url) {
    const id = pokemon.url.split('/').slice(-2, -1)[0];
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
  return `https://placehold.co/96x96/cccccc/ffffff?text=${pokemon.name?.charAt(0)?.toUpperCase()}`;
};

export const formatName = (name) => {
    if (!name) return '';
    return name
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase())
      .replace(/^Generation (\w+)$/, (_, numeral) => `Generation ${numeral.toUpperCase()}`);
};

