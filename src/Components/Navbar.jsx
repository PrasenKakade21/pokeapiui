import React, { useState } from 'react';
import { Link, NavLink } from "react-router-dom";
import { Swords, Package, Dna, ChevronDown, Apple, Trophy, MapPin, Gamepad2, Map, Cog } from 'lucide-react';

const Navbar = () => {
    const [isExplorerOpen, setIsExplorerOpen] = useState(false);

    const activeLinkStyle = {
        color: '#22d3ee', // Equivalent to Tailwind's cyan-400
    };

    return (
        // Styling to better match the app's theme
        <header className="h-16 bg-gray-900 border-b border-cyan-500/30 shadow-lg z-50 w-full">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-full flex justify-between items-center">
                {/* Logo / Home Link */}
                <Link to="/" className="flex items-center gap-2">
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" alt="Pokeball" className="h-8 w-8" />
                    <span className="text-xl font-bold text-white tracking-tight">Pokédex Network</span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-6">
                    <NavLink 
                        to="/" 
                        className="text-gray-300 hover:text-white font-semibold transition-colors"
                        style={({ isActive }) => isActive ? activeLinkStyle : undefined}
                    >
                        Pokédex
                    </NavLink>
                    
                    {/* Data Explorer Dropdown */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                            onBlur={() => setTimeout(() => setIsExplorerOpen(false), 150)} // Close on blur with a small delay
                            className="flex items-center gap-1 text-gray-300 hover:text-white font-semibold transition-colors"
                        >
                            Data Explorer
                            <ChevronDown size={16} className={`transition-transform ${isExplorerOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isExplorerOpen && (
                            // UPDATED: Dropdown with clearer, grouped item links
                            <div className="absolute right-0 mt-2 w-56 bg-gray-900 border border-cyan-500/30 rounded-lg shadow-xl animate-fade-in py-1">
                                <Link to="/items" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Package size={16}/> All Items</Link>
                                <Link to="/items?category=berries" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Apple size={16}/> Berries</Link>
                                <Link to="/items?category=machines" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Cog size={16}/> Machines (TMs)</Link>
                                
                                <div className="my-1 h-px bg-white/10"></div> {/* Separator */}

                                <Link to="/contests" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Trophy size={16}/> Contests</Link>
                                <Link to="/encounters" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><MapPin size={16}/> Encounters</Link>
                                <Link to="/evolution" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Dna size={16}/> Evolution</Link>
                                <Link to="/games" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Gamepad2 size={16}/> Games</Link>
                                <Link to="/locations" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Map size={16}/> Locations</Link>
                                <Link to="/moves" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"><Swords size={16}/> Moves</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
