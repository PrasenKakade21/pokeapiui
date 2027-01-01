import { useT } from '../i18n/translate';
import LanguagePicker from './LanguagePicker';
import React, { useState } from 'react';
import Logo from './Logo';
import { Link } from "react-router-dom";
import { Swords, Package, Dna, ChevronDown, Apple, Trophy, MapPin, Gamepad2, Map, Cog, Database } from 'lucide-react';

const Navbar = () => {
  const t = useT();
    const [isExplorerOpen, setIsExplorerOpen] = useState(false);


    return (
        // Styling to better match the app's theme
        <header className="relative h-16 z-50 w-full bg-dex-red border-b-4 border-dex-red-dark">
            <div className="w-full max-w-7xl mx-auto px-2 min-[360px]:px-4 sm:px-6 h-full flex justify-between items-center gap-2">
                {/* Logo / Home Link */}
                <Link to="/" aria-label="Pokédex Network home" className="flex items-center gap-2">
                    <Logo />
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-2 sm:gap-6 text-sm sm:text-base whitespace-nowrap">
                    <a
                        href="https://pokeapi.co"
                        target="_blank"
                        rel="noreferrer"
                        className="hidden sm:block text-white hover:text-dex-yellow font-semibold transition-colors"
                    >
                        PokéAPI
                    </a>
                    <a
                        href="https://github.com/PrasenKakade21/pokeapiui"
                        target="_blank"
                        rel="noreferrer"
                        className="text-white hover:text-dex-yellow font-semibold transition-colors"
                    >
                        GitHub
                    </a>
                    <Link to="/play" aria-label={t('Play')} className="flex items-center gap-1 text-white hover:text-dex-yellow font-semibold transition-colors">
                        <Gamepad2 size={18} aria-hidden="true" />
                        <span className="hidden sm:inline">{t('Play')}</span>
                    </Link>
                    <LanguagePicker />
                    
                    {/* Data Explorer Dropdown */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsExplorerOpen(!isExplorerOpen)}
                            onBlur={() => setTimeout(() => setIsExplorerOpen(false), 150)} // Close on blur with a small delay
                            className="flex items-center gap-1 text-white hover:text-dex-yellow font-semibold transition-colors"
                        >
                            <Database size={18} aria-hidden="true" className="sm:hidden" />
                            <span className="sr-only sm:hidden">{t('Explore')}</span>
                            <span className="hidden sm:inline">{t('Data Explorer')}</span>
                            <ChevronDown size={16} className={`max-[359px]:hidden transition-transform ${isExplorerOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isExplorerOpen && (
                            // UPDATED: Dropdown with clearer, grouped item links
                            <div className="absolute right-0 mt-2 w-56 z-50 bg-dex-screen border border-dex-red-dark rounded-lg shadow-xl animate-fade-in py-1">
                                <Link to="/items" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Package size={16}/> {t('All Items')}</Link>
                                <Link to="/items?category=berries" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Apple size={16}/> {t('Berries')}</Link>
                                <Link to="/items?category=machines" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Cog size={16}/> {t('Machines (TMs)')}</Link>
                                
                                <div className="my-1 h-px bg-neutral-300"></div> {/* Separator */}

                                <Link to="/contests" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Trophy size={16}/> {t('Contests')}</Link>
                                <Link to="/explore/encounter-method" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><MapPin size={16}/> {t('Encounters')}</Link>
                                <Link to="/explore/evolution-chain" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Dna size={16}/> {t('Evolution')}</Link>
                                <Link to="/explore/generation" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Gamepad2 size={16}/> {t('Games')}</Link>
                                <Link to="/explore/region" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Map size={16}/> {t('Locations')}</Link>
                                <Link to="/moves" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Swords size={16}/> {t('Moves')}</Link>
                                <div className="my-1 h-px bg-neutral-300"></div>
                                <Link to="/explore" className="flex items-center gap-3 px-4 py-2 text-sm text-dex-ink hover:bg-neutral-300"><Database size={16}/> {t('All data')}</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
