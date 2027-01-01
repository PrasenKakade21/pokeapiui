// "Memory match": turn over two cards at a time and find all eight pairs.
import { useEffect, useState } from 'react';
import { artworkUrl } from '../../API/resources';
import { useT } from '../../i18n/translate';
import { formatName } from '../../Utility/Utlity';
import pokemonIndex from '../../data/pokemonIndex.json';
import { randomId, readBest, saveBest, shuffle } from './shared';
import GameOver from './GameOver';

const PAIRS = 8;

// A perfect game is 2400; each extra turn costs 100, down to 800 for finishing at all.
const points = (turns) => Math.max(800, 2400 - (turns - PAIRS) * 100);

const deal = (size) => {
  const ids = new Set();
  while (ids.size < PAIRS) ids.add(randomId(size));
  return shuffle([...ids, ...ids]);
};

const CardBack = () => (
  <svg viewBox="0 0 40 40" className="h-1/2 w-1/2" aria-hidden="true">
    <circle cx="20" cy="20" r="17" fill="#f5f5f5" />
    <path d="M3 20a17 17 0 0 1 34 0Z" fill="#dc0a2d" />
    <circle cx="20" cy="20" r="17" fill="none" stroke="#222224" strokeWidth="3" />
    <path d="M3 20h34" stroke="#222224" strokeWidth="3" />
    <circle cx="20" cy="20" r="5" fill="#f5f5f5" stroke="#222224" strokeWidth="3" />
  </svg>
);

const MemoryGame = ({ size }) => {
  const t = useT();
  const bestKey = `pokedex-memory-best-${size}`;
  const [cards, setCards] = useState(() => deal(size));
  const [open, setOpen] = useState([]);
  const [found, setFound] = useState([]);
  const [turns, setTurns] = useState(0);
  const [best, setBest] = useState(() => readBest(bestKey));
  const won = found.length === PAIRS;
  const [newBest, setNewBest] = useState(false);

  // Two cards that do not match stay up for a moment, then turn back.
  useEffect(() => {
    if (open.length < 2) return undefined;
    const timer = setTimeout(() => setOpen([]), 900);
    return () => clearTimeout(timer);
  }, [open]);

  const flip = (index) => {
    if (open.length === 2 || open.includes(index) || found.includes(cards[index])) return;
    if (open.length === 0) {
      setOpen([index]);
      return;
    }
    setTurns(turns + 1);
    if (cards[open[0]] !== cards[index]) {
      setOpen([open[0], index]);
      return;
    }
    setOpen([]);
    setFound([...found, cards[index]]);
    if (found.length + 1 === PAIRS && (!best || turns + 1 < best)) {
      saveBest(bestKey, turns + 1);
      setNewBest(true);
      setBest(turns + 1);
    }
  };

  const restart = () => {
    setCards(deal(size));
    setOpen([]);
    setFound([]);
    setTurns(0);
    setNewBest(false);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 sm:gap-3">
      <div className="flex items-center justify-between gap-3 font-bold">
        <span>{t('Turns')}: <span className="text-2xl font-black tabular-nums short:text-xl">{turns}</span></span>
        <button type="button" onClick={restart} className="rounded-lg bg-dex-red px-4 py-1.5 short:py-0.5 text-sm font-bold text-white hover:bg-dex-red-dark">
          {t('Restart')}
        </button>
        <span>{t('Best')}: {best || '—'}</span>
      </div>

      <p className="sr-only" aria-live="polite">{won ? t('You found them all!') : ''}</p>
      {won && (
        <GameOver title={t('You found them all!')} score={points(turns)} newBest={newBest} onRestart={restart} delay={700} detail={<>{t('Turns')}: {turns}</>} />
      )}

      <div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-4 gap-2 short:grid-cols-8 short:grid-rows-2 short:gap-1">
        {cards.map((id, index) => {
          const matched = found.includes(id);
          const up = matched || open.includes(index);
          const name = formatName(pokemonIndex[id - 1].name);
          return (
            <button
              key={`${index}-${id}`}
              type="button"
              onClick={() => flip(index)}
              aria-label={up ? name : `${t('Card')} ${index + 1}`}
              className={`relative flex min-h-0 min-w-0 items-center justify-center rounded-lg transition-colors ${matched ? 'bg-dex-green/30' : up ? 'bg-sky-100' : 'bg-dex-panel hover:bg-dex-yellow'}`}
            >
              {up ? (
                <img src={artworkUrl(id)} alt="" draggable="false" className="absolute inset-0 h-full w-full object-contain p-1 select-none" />
              ) : (
                <CardBack />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MemoryGame;
