import { pick, useLanguage } from '../i18n/language';
import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import MoreData from '../Components/explore/MoreData';
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Brain, Gauge, TrendingUp } from 'lucide-react';
import { LoadingSpinner } from '../Components/LoadingSpinner';
import pokemonAPI from '../API/pokemonAPI';
import { formatName } from '../Utility/Utlity';
import useNav from '../Hooks/useNav';

// --- Main Page Component ---
const CharacteristicInfoPage = () => {
  const t = useT();
    const { id } = useParams();
    const [characteristicData, setCharacteristicData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { goBack } = useNav();
    const { lang } = useLanguage();

    useEffect(() => {
        const loadCharacteristicData = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await pokemonAPI.fetchCharacteristicDetails(id);
                setCharacteristicData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            loadCharacteristicData();
        }
    }, [id]);

    if (loading) return <div className="flex items-center justify-center min-h-screen"><LoadingSpinner message="Analyzing Characteristic data..." /></div>;
    if (error) return <div className="on-sky text-center text-xl mt-20">{t('Error')}: {error}</div>;
    if (!characteristicData) return <div className="on-sky text-center text-xl mt-20">{t('No Characteristic data found')}</div>;

    const { descriptions, highest_stat, gene_modulo, possible_values } = characteristicData;
    const descriptionEntry = pick(descriptions, lang);

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
            <button onClick={goBack} className="flex items-center gap-2 on-sky font-semibold hover:underline mb-4">
                <ArrowLeft size={20} />
                {t('Back')}
            </button>

            <main className="bg-dex-screen rounded-2xl p-4 sm:p-6 shadow-2xl border border-dex-ink/15">
                {/* --- Header Section --- */}
                <header className={`text-center mb-8 p-6 rounded-xl bg-dex-panel`}>
                    <h1 className={`text-4xl md:text-6xl font-bold tracking-tight text-dex-red-dark`}>
                        {descriptionEntry ? descriptionEntry.description : t('Characteristic #{n}', { n: id })}
                    </h1>
                </header>

                {/* --- Main Content Grid --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* --- Left Column: Core Info --- */}
                    <div className="bg-white/80 p-6 rounded-xl space-y-4">
                        <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                            <BookOpen />
                            {t('Summary')}
                        </h3>
                        <p className="text-neutral-700 leading-relaxed">
                            {t("In the Pokémon games, a characteristic is a short phrase that indicates which of a Pokémon's stats has the highest Individual Value (IV). This provides a hint about the Pokémon's innate strengths.")}
                        </p>
                        {highest_stat && (
                            <div className="bg-dex-panel/60 p-4 rounded-lg">
                                <div className="text-sm font-semibold text-neutral-600 uppercase flex items-center gap-2"><TrendingUp />{t('Highest Stat')}</div>
                                <div className="text-2xl font-bold text-dex-ink capitalize mt-1"><Name resource="stat" id={highest_stat.name} fallback={formatName(highest_stat.name)} /></div>
                            </div>
                        )}
                    </div>

                    {/* --- Right Column: Technical Details --- */}
                    <div className="bg-white/80 p-6 rounded-xl space-y-4">
                         <h3 className="font-bold text-dex-ink text-2xl mb-3 flex items-center gap-2">
                            <Brain />
                            {t('Technical Data')}
                        </h3>
                        <div className="bg-dex-panel/60 p-4 rounded-lg">
                            <div className="text-sm font-semibold text-neutral-600 uppercase flex items-center gap-2"><Gauge />{t('Gene Modulo')}</div>
                            <p className="text-2xl font-bold text-dex-ink mt-1">
                                {gene_modulo}
                            </p>
                            <p className="text-xs text-neutral-500 mt-1">{t("This value is used in-game to determine which characteristic to display based on the Pokémon's personality value.")}</p>
                        </div>
                        {possible_values && possible_values.length > 0 && (
                             <div className="bg-dex-panel/60 p-4 rounded-lg">
                                <div className="text-sm font-semibold text-neutral-600 uppercase flex items-center gap-2"><Brain />{t('Possible IV Values')}</div>
                                <p className="text-neutral-700 mt-1">
                                    {t('This characteristic appears if the highest IV ends in one of these digits:')} <span className="font-mono text-dex-ink">{possible_values.join(', ')}</span>
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <MoreData resource="characteristic" id={id} omit={['highest_stat', 'gene_modulo', 'possible_values']} />
            </main>
        </div>
    );
};

export default CharacteristicInfoPage;
