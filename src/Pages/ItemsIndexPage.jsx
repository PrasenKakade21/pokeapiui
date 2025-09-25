import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Package } from 'lucide-react';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { ErrorMessage } from '../Components/ErrorMessage';
import useNav from '../Hooks/useNav';

// --- Reusable Sub-components ---

const ItemCard = ({ item, onItemClick }) => {
    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${item.name}.png`;

    return (
        <div
            onClick={() => onItemClick(item.name)}
            className="group relative flex flex-col items-center justify-center text-center bg-white/5 p-4 rounded-2xl border border-white/10 shadow-lg cursor-pointer transition-all duration-300 hover:!scale-105 hover:bg-white/10 hover:border-cyan-400/50"
        >
            <div className="flex-grow flex items-center justify-center">
                <img
                    src={imageUrl}
                    alt={item.name}
                    className="w-16 h-16 object-contain drop-shadow-lg transition-transform duration-500 group-hover:scale-125"
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png'; }}
                />
            </div>
            <h3 className="text-sm font-bold text-white capitalize tracking-tight mt-2 h-10 flex items-center">{formatName(item.name)}</h3>
        </div>
    );
};


// --- Main Items Index Page Component ---
function ItemsIndexPage() {
    const { gotoItem } = useNav();
    const location = useLocation();
    const navigate = useNavigate();

    // State Management
    const [masterList, setMasterList] = useState([]);
    const [nextUrl, setNextUrl] = useState(null);
    const [itemCategories, setItemCategories] = useState([]);
    
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    const [isLoading, setIsLoading] = useState(true);
    const [isFiltering, setIsFiltering] = useState(false); // Now only for "Load More"
    const [error, setError] = useState(null);

    // Effect to fetch the list of categories for the filter dropdown
    useEffect(() => {
        const getCategories = async () => {
            try {
                const catRes = await pokemonAPI.fetchItemCategories();
                setItemCategories(catRes.results.sort((a, b) => a.name.localeCompare(b.name)));
            } catch (e) {
                console.error("Could not fetch item categories.");
            }
        };
        getCategories();
    }, []);
    
    // REVISED: This useEffect now has more robust loading and data handling logic
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        let categoryFromURL = queryParams.get('category') || '';
        
        if (categoryFromURL === 'machines') {
            categoryFromURL = 'all-machines';
        }

        setSelectedCategory(categoryFromURL);

        const fetchData = async () => {
            setIsLoading(true); // Always show the main loader for a new category fetch
            setError(null);
            setMasterList([]); // Clear previous results immediately to prevent showing stale data
            
            try {
                if (categoryFromURL) {
                    const items = await pokemonAPI.fetchItemsByCategory(categoryFromURL);
                    setMasterList(items);
                    setNextUrl(null);
                } else {
                    const itemsRes = await pokemonAPI.fetchAllItems();
                    setMasterList(itemsRes.results);
                    setNextUrl(itemsRes.next);
                }
            } catch (e) {
                setError("Could not load items. Please try again.");
                setMasterList([]);
            } finally {
                setIsLoading(false); // Always turn off the main loader
            }
        };

        fetchData();
    }, [location.search]); // This effect correctly re-runs whenever the URL query string changes
    
    const handleCategoryChange = (e) => {
        const newCategory = e.target.value;
        navigate(newCategory ? `/items?category=${newCategory}` : '/items');
    };

    const handleLoadMore = async () => {
        if (!nextUrl) return;
        setIsFiltering(true); // Use the secondary loader for this action
        try {
            const data = await pokemonAPI.fetchAllItems(nextUrl);
            setMasterList(prev => [...prev, ...data.results]);
            setNextUrl(data.next);
        } catch (e) {
            setError("Could not load more items.");
        } finally {
            setIsFiltering(false);
        }
    };

    const filteredList = useMemo(() => {
        if (!searchTerm) return masterList;
        return masterList.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [searchTerm, masterList]);

    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 text-white">
            <header className="text-center py-10 sm:py-16">
                <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-3 tracking-tighter">
                    Item Database
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                    Browse all items, berries, and machines from the Pokémon world.
                </p>
            </header>

            <div className="sticky top-4 z-10 bg-gray-800/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative w-full md:flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for an item..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/20 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-gray-400 border border-transparent focus:border-cyan-400 focus:ring-0 transition"
                    />
                </div>
                <select value={selectedCategory} onChange={handleCategoryChange} className="bg-black/20 rounded-lg px-4 py-3 text-white border border-transparent focus:border-cyan-400 focus:ring-0 w-full md:w-auto">
                    <option value="">All Categories</option>
                    {itemCategories.map(cat => <option key={cat.name} value={cat.name}>{formatName(cat.name)}</option>)}
                </select>
            </div>

            {isLoading && <div className="w-full flex justify-center py-20"><LoadingSpinner message="Loading Items..." /></div>}
            {error && <ErrorMessage error={error} />}
            
            {!isLoading && !error && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
                        {filteredList.map(item => (
                            <ItemCard key={item.name} item={item} onItemClick={gotoItem} />
                        ))}
                    </div>

                    {filteredList.length === 0 && !isFiltering && (
                        <div className="text-center py-20 text-gray-400">
                            <h3 className="text-2xl font-bold">No Items Found</h3>
                            <p>Try adjusting your search or filter criteria.</p>
                        </div>
                    )}
                    
                    {isFiltering && <div className="w-full flex justify-center py-10"><LoadingSpinner message="Loading..." /></div>}

                    {nextUrl && !searchTerm && (
                        <div className="mt-10 text-center">
                            <button onClick={handleLoadMore} className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold px-8 py-3 rounded-lg hover:opacity-90 transition-opacity">
                                Load More Items
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default ItemsIndexPage;
