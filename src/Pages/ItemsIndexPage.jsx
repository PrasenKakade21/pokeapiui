import SunRise from '../Components/SunRise';
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import SearchSelect from '../Components/SearchSelect';
import { PageHero } from '../Components/Dex';
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Package } from 'lucide-react';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { ErrorMessage } from '../Components/ErrorMessage';


const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items';

const ItemCard = ({ item }) => (
    <Link to={`/item/${item.name}`} className="group flex min-w-0 flex-col rounded-2xl bg-dex-screen p-2 shadow-lg transition-transform hover:-translate-y-1">
        <div className="flex aspect-square items-center justify-center rounded-xl bg-dex-yellow/20">
            <img
                src={`${SPRITES}/${item.name}.png`}
                alt=""
                loading="lazy"
                className="h-1/2 w-1/2 object-contain [image-rendering:pixelated] drop-shadow-lg transition-transform group-hover:scale-125"
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `${SPRITES}/poke-ball.png`; }}
            />
        </div>
        <h3 className="mt-2 flex min-h-10 items-center justify-center text-center text-sm font-extrabold text-dex-ink break-words"><Name resource="item" id={item.name} fallback={formatName(item.name)} /></h3>
    </Link>
);

// --- Main Items Index Page Component ---
function ItemsIndexPage() {
  const t = useT();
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
    
    const handleCategoryChange = (newCategory) => {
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
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
            <PageHero title="Item Bag">Browse items, berries and machines.</PageHero>

            <div className="relative md:sticky md:top-4 z-20 mb-6 flex flex-col gap-3 rounded-2xl bg-dex-screen p-4 md:flex-row">
                <input
                    type="text"
                    placeholder={t('Search for an item...')}
                    aria-label={t('Search items')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full flex-1 rounded-lg border border-transparent bg-dex-panel/60 px-4 py-3 text-dex-ink outline-none placeholder:text-neutral-500 focus:border-dex-blue"
                />
                <SearchSelect
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    placeholder="All Categories"
                    options={[{ value: 'berries', label: t('Berries') }, ...itemCategories.map(cat => ({ value: cat.name, label: formatName(cat.name) }))]}
                    alignRight
                    className="w-full md:w-60"
                />
            </div>
            <SunRise />

            {isLoading && <div className="w-full flex justify-center py-20"><LoadingSpinner message="Loading Items..." /></div>}
            {error && <ErrorMessage error={error} />}

            {!isLoading && !error && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                        {filteredList.map(item => <ItemCard key={item.name} item={item} />)}
                    </div>
                    {filteredList.length === 0 && <p className="on-sky py-16 text-center text-lg font-semibold">{t('No items found.')}</p>}
                    {isFiltering && <div className="w-full flex justify-center py-10"><LoadingSpinner message="Loading more..." /></div>}
                    {nextUrl && !isFiltering && !searchTerm && (
                        <button onClick={handleLoadMore} className="mx-auto mt-8 block rounded-full bg-dex-red px-6 py-3 font-bold text-white hover:bg-dex-red-dark">
                            {t('Load more items')}
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

export default ItemsIndexPage;
