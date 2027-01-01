// One game, at /play/<slug>.
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useT } from '../i18n/translate';
import GameScreen from '../Components/games/GameScreen';
import { GAMES } from '../Components/games/list';

const POOLS = [
  { size: 151, label: 'First 151' },
  { size: 1025, label: 'All Pokémon' },
];

const GamePage = () => {
  const t = useT();
  const { slug } = useParams();
  const [size, setSize] = useState(POOLS[0].size);
  const game = GAMES.find((entry) => entry.slug === slug);
  if (!game) return <Navigate to="/play" replace />;
  const { title, Game } = game;

  return (
    <GameScreen title={t(title)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to="/play" className="flex items-center gap-1 rounded-full bg-dex-panel px-3 py-1 text-sm font-bold hover:bg-neutral-300">
          <ArrowLeft size={15} aria-hidden="true" /> {t('All games')}
        </Link>
        <div className={`flex gap-1 ${game.noPool ? 'hidden' : ''}`}>
          {POOLS.map((pool) => (
            <button
              key={pool.size}
              type="button"
              aria-pressed={size === pool.size}
              onClick={() => setSize(pool.size)}
              className={`rounded-full px-3 py-1 text-xs font-bold ${size === pool.size ? 'bg-dex-ink text-white' : 'bg-dex-panel hover:bg-neutral-300'}`}
            >
              {t(pool.label)}
            </button>
          ))}
        </div>
      </div>

      <Game key={`${slug}-${size}`} size={size} />
    </GameScreen>
  );
};

export default GamePage;
