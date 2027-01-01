import SunRise from '../Components/SunRise';
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Smile, Star, Lightbulb, Dumbbell } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import { ErrorMessage } from '../Components/ErrorMessage';
import PokeImage from '../Components/explore/PokeImage';
import { BackButton, Meter, PageHero, Panel } from '../Components/Dex';
import useResource from '../Hooks/useResource';

// --- Helper Functions & API ---

// Utility to format names (e.g., "super-cool" -> "Super Cool")
const formatName = (name) => {
    if (!name) return '';
    return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

// API object to encapsulate fetch logic
const api = {
    // Fetches the list of all contest types
    fetchContestTypes: async () => {
        const response = await fetch('https://pokeapi.co/api/v2/contest-type/');
        if (!response.ok) throw new Error('Failed to fetch contest types.');
        const data = await response.json();
        const detailedResponses = await Promise.all(data.results.map(type => fetch(type.url)));
        const detailedData = await Promise.all(detailedResponses.map(res => res.json()));
        return detailedData;
    },
    // Fetches detailed information for a specific contest type by its ID
    fetchContestDetails: async (id) => {
        const response = await fetch(`https://pokeapi.co/api/v2/contest-type/${id}/`);
        if (!response.ok) throw new Error(`Failed to fetch details for contest ${id}.`);
        return await response.json();
    },
};


const STYLES = {
    cool: { color: 'bg-red-500', icon: Star },
    beauty: { color: 'bg-blue-500', icon: Heart },
    cute: { color: 'bg-pink-500', icon: Smile },
    smart: { color: 'bg-green-600', icon: Lightbulb },
    tough: { color: 'bg-yellow-500', icon: Dumbbell },
};
const styleOf = (name) => STYLES[name] ?? { color: 'bg-neutral-500', icon: Star };

const ContestCard = ({ contest, onContestClick }) => {
    const { color, icon: Icon } = styleOf(contest.name);
    return (
        <button type="button" onClick={() => onContestClick(contest.id)} className="group min-w-0 overflow-hidden rounded-2xl bg-dex-screen text-left shadow-lg transition-transform hover:-translate-y-1">
            <span className={`flex h-28 items-center justify-center text-white ${color}`}>
                <Icon size={48} className="transition-transform group-hover:scale-125" />
            </span>
            <span className="block p-4">
                <span className="block text-2xl font-extrabold text-dex-ink"><Name resource="contest-type" id={contest.name} fallback={formatName(contest.name)} /></span>
                <span className="block text-sm font-semibold text-neutral-600"><Name resource="berry-flavor" id={contest.berry_flavor.name} fallback={formatName(contest.berry_flavor.name)} /></span>
            </span>
        </button>
    );
};

// The berries that carry this contest's flavor, strongest first.
const FlavorBerries = ({ flavor, color }) => {
  const t = useT();
    const { data, error } = useResource(`berry-flavor/${flavor}/`);
    if (error) return <p className="text-sm text-dex-red-dark">{error}</p>;
    if (!data) return <p className="text-sm text-neutral-600">{t('Loading berries…')}</p>;
    return (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[...data.berries].sort((a, b) => b.potency - a.potency).map(({ berry, potency }) => (
                <Link key={berry.name} to={`/item/${berry.name}-berry`} className="flex min-w-0 items-center gap-3 rounded-xl bg-dex-screen p-3 shadow-sm hover:shadow-md">
                    <PokeImage sources={[`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${berry.name}-berry.png`]} alt="" className="h-10 w-10 shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                        <Meter label={<Name resource="item" id={`${berry.name}-berry`} fallback={berry.name} />} value={potency} max={40} color={color} />
                    </div>
                </Link>
            ))}
        </div>
    );
};

// --- Main Contest Page Component ---

function ContestsPage() {
  const t = useT();
    // State Management
    const [contestTypes, setContestTypes] = useState([]);
    const [selectedContest, setSelectedContest] = useState(null);
    const [contestDetails, setContestDetails] = useState(null);
    
    const [isLoading, setIsLoading] = useState(true);
    const [isDetailLoading, setIsDetailLoading] = useState(false);
    const [error, setError] = useState(null);

    // Initial data load for all contest types
    useEffect(() => {
        const fetchInitialData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const typesData = await api.fetchContestTypes();
                setContestTypes(typesData);
            } catch (e) {
                setError("Failed to load Pokémon Contest data. Please check your connection and try again.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    // Handler to fetch details when a contest is selected
    const handleContestClick = async (contestId) => {
        setSelectedContest(contestId);
        setIsDetailLoading(true);
        setError(null);
        try {
            const details = await api.fetchContestDetails(contestId);
            setContestDetails(details);
        } catch (e) {
            setError(`Could not load details for this contest type.`);
            setContestDetails(null);
        } finally {
            setIsDetailLoading(false);
        }
    };
    
    // Handler to go back to the main list view
    const handleBackClick = () => {
        setSelectedContest(null);
        setContestDetails(null);
        setError(null);
    };

    // --- Render Logic ---

    if (selectedContest) {
        const { color } = styleOf(contestDetails?.name);
        return (
            <div className="w-full max-w-6xl mx-auto p-3 sm:p-4 animate-fade-in">
                <BackButton onClick={handleBackClick}>All contests</BackButton>

                {isDetailLoading && <div className="flex justify-center"><LoadingSpinner message="Loading Contest..." /></div>}
                {error && <ErrorMessage error={error} />}

                {contestDetails && !isDetailLoading && (
                    <main className="space-y-4 rounded-3xl bg-dex-screen p-3 sm:p-6 shadow-2xl">
                        <header className={`rounded-2xl p-6 text-center text-white ${color}`}>
                            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{t('{name} Contest', { name: <Name resource="contest-type" id={contestDetails.name} fallback={formatName(contestDetails.name)} /> })}</h1>
                            <p className="mt-1 font-semibold">{t('{name} flavor', { name: <Name resource="berry-flavor" id={contestDetails.berry_flavor.name} fallback={formatName(contestDetails.berry_flavor.name)} /> })}</p>
                        </header>

                        <Panel title={t('{name} berries', { name: <Name resource="berry-flavor" id={contestDetails.berry_flavor.name} fallback={formatName(contestDetails.berry_flavor.name)} /> })}>
                            <FlavorBerries flavor={contestDetails.berry_flavor.name} color={color} />
                        </Panel>
                    </main>
                )}
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6">
            <PageHero title="Pokémon Contests">The five contest categories and the berry flavor behind each.</PageHero>

            {isLoading && <div className="flex justify-center"><LoadingSpinner message="Loading Contest Types..." /></div>}
            {error && <ErrorMessage error={error} />}

            {!isLoading && !error && (
                <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 animate-fade-in">
                    {contestTypes.map(contest => (
                        <ContestCard key={contest.id} contest={contest} onContestClick={handleContestClick} />
                    ))}
                </div>
                <SunRise />
                </>
            )}
        </div>
    );
}

export default ContestsPage;
