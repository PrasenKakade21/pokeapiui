import React, { useState, useEffect } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';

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
    // Calls the Gemini API to generate a description
    generateContestDescription: async (contestName, retries = 3, delay = 1000) => {
        const prompt = `Describe the Pokémon Contest category "${contestName}" in 2-3 creative and exciting sentences. Imagine you are a contest announcer hyping up the crowd. Focus on the theme and what makes a Pokémon shine in this category.`;
        
        const apiKey = ""; // Canvas will provide the key
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{ role: "user", parts: [{ text: prompt }] }]
        };

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                 if (response.status === 429 && retries > 0) {
                    await new Promise(res => setTimeout(res, delay));
                    return api.generateContestDescription(contestName, retries - 1, delay * 2);
                }
                throw new Error(`API request failed with status ${response.status}`);
            }

            const result = await response.json();
            if (result.candidates && result.candidates.length > 0 && result.candidates[0].content.parts.length > 0) {
                return result.candidates[0].content.parts[0].text;
            } else {
                throw new Error("Invalid response structure from Gemini API.");
            }
        } catch (error) {
            console.error("Gemini API call failed:", error);
            if (retries > 0) {
                await new Promise(res => setTimeout(res, delay));
                return api.generateContestDescription(contestName, retries - 1, delay * 2);
            }
            throw error;
        }
    }
};


// --- Reusable UI Components ---

const LoadingSpinner = ({ message = "Loading..." }) => (
    <div className="flex flex-col items-center justify-center gap-4 text-center py-10">
        <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-lg font-semibold text-gray-300">{message}</p>
    </div>
);

const ErrorMessage = ({ error }) => (
    <div className="text-center py-10 px-4 bg-red-900/20 border border-red-500/50 rounded-lg">
        <h3 className="text-2xl font-bold text-red-400">Oops! Something went wrong.</h3>
        <p className="text-red-300 mt-2">{error}</p>
    </div>
);

const ContestCard = ({ contest, onContestClick }) => {
    const contestStyles = {
        "Cool": { bg: "bg-red-500/10", border: "border-red-400/30", hoverBorder: "hover:border-red-400", shadow: "shadow-red-500/20" },
        "Beautiful": { bg: "bg-blue-500/10", border: "border-blue-400/30", hoverBorder: "hover:border-blue-400", shadow: "shadow-blue-500/20" },
        "Cute": { bg: "bg-pink-500/10", border: "border-pink-400/30", hoverBorder: "hover:border-pink-400", shadow: "shadow-pink-500/20" },
        "Smart": { bg: "bg-green-500/10", border: "border-green-400/30", hoverBorder: "hover:border-green-400", shadow: "shadow-green-500/20" },
        "Tough": { bg: "bg-yellow-500/10", border: "border-yellow-400/30", hoverBorder: "hover:border-yellow-400", shadow: "shadow-yellow-500/20" },
    };
    const style = contestStyles[formatName(contest.name)] || { bg: "bg-gray-500/10", border: "border-gray-400/30", hoverBorder: "hover:border-gray-400", shadow: "shadow-gray-500/20" };

    return (
        <div
            onClick={() => onContestClick(contest.id)}
            className={`group relative overflow-hidden p-6 rounded-2xl border ${style.bg} ${style.border} ${style.hoverBorder} shadow-lg hover:shadow-xl ${style.shadow} cursor-pointer transition-all duration-300 transform hover:-translate-y-1`}
        >
            <div className="flex flex-col justify-between h-full">
                <div>
                    <h3 className="text-3xl font-extrabold text-white capitalize tracking-tight">{formatName(contest.name)}</h3>
                    <p className="text-sm font-bold text-white/50">{formatName(contest.berry_flavor.name)} Flavor</p>
                </div>
                <div className="text-right mt-4">
                     <span className="text-white/80 font-semibold group-hover:text-white transition-colors">View Moves &rarr;</span>
                </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
    );
};

// --- Main Contest Page Component ---

function ContestsPage() {
    // State Management
    const [contestTypes, setContestTypes] = useState([]);
    const [selectedContest, setSelectedContest] = useState(null);
    const [contestDetails, setContestDetails] = useState(null);
    const [geminiDescription, setGeminiDescription] = useState('');
    
    const [isLoading, setIsLoading] = useState(true);
    const [isDetailLoading, setIsDetailLoading] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState(null);
    const [generationError, setGenerationError] = useState(null);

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
        setGeminiDescription(''); // Reset description
        setGenerationError(null);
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
    
    // Handler to generate description from Gemini
    const handleGenerateDescription = async () => {
        if (!contestDetails) return;
        setIsGenerating(true);
        setGenerationError(null);
        setGeminiDescription('');
        try {
            const description = await api.generateContestDescription(formatName(contestDetails.name));
            setGeminiDescription(description);
        } catch (e) {
            setGenerationError("Couldn't get a description from Gemini. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Handler to go back to the main list view
    const handleBackClick = () => {
        setSelectedContest(null);
        setContestDetails(null);
        setError(null);
    };

    // --- Render Logic ---

    // View for displaying contest details and associated moves
    if (selectedContest) {
        return (
            <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 text-white animate-fade-in">
                <button 
                    onClick={handleBackClick} 
                    className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg mb-8 hover:bg-white/20 transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back to Contest Types
                </button>

                {isDetailLoading && <LoadingSpinner message="Loading Contest Moves..." />}
                {error && <ErrorMessage error={error} />}
                
                {contestDetails && !isDetailLoading && (
                    <>
                        <div className="text-center mb-10">
                            <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2 tracking-tighter">
                                {formatName(contestDetails.name)} Moves
                            </h1>
                            <p className="text-lg text-gray-300">Moves that are known for their <span className="font-bold lowercase">{formatName(contestDetails.name)}</span> appeal.</p>
                        </div>
                        
                        {/* Gemini Feature Section */}
                        <div className="my-8 p-6 bg-gray-800/50 backdrop-blur-md rounded-2xl border border-white/10 text-center">
                            <h2 className="text-2xl font-bold text-white mb-4">Contest Insights</h2>
                            {isGenerating ? (
                                <LoadingSpinner message="Generating with Gemini..." />
                            ) : geminiDescription ? (
                                <p className="text-lg text-cyan-200 italic animate-fade-in">{geminiDescription}</p>
                            ) : (
                                <>
                                    <p className="text-gray-300 mb-4">Want a creative take on this contest type?</p>
                                    <button onClick={handleGenerateDescription} className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto">
                                        <Sparkles size={20} />
                                        Ask Gemini
                                    </button>
                                </>
                            )}
                            {generationError && <p className="text-red-400 mt-4">{generationError}</p>}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {contestDetails.moves.map(move => (
                                <div key={move.name} className="bg-black/20 p-3 rounded-lg border border-white/10 text-center hover:bg-white/10 transition-colors">
                                    <p className="font-bold text-white capitalize truncate">{formatName(move.name)}</p>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        );
    }
    
    // Main view for displaying the list of contest types
    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 text-white">
            <div className="text-center py-10 sm:py-16">
                <h1 className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-3 tracking-tighter">
                    Pokémon Contests
                </h1>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                    Explore the different categories of Pokémon Contests and the moves that shine in each.
                </p>
            </div>

            {isLoading && <LoadingSpinner message="Loading Contest Types..." />}
            {error && <ErrorMessage error={error} />}
            
            {!isLoading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                    {contestTypes.map(contest => (
                        <ContestCard key={contest.id} contest={contest} onContestClick={handleContestClick} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ContestsPage;

// Add this CSS to your global stylesheet for the fade-in animation
/*
@keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
}
*/
