// The end of a game: a big score that counts up over the top of the board.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useT } from '../../i18n/translate';

const COUNT_MS = 1400;

const useCountUp = (target, running) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!running) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const started = performance.now();
    let frame;
    const step = (now) => {
      const part = still ? 1 : Math.min(1, Math.max(0, (now - started) / COUNT_MS));
      // Fast at first, slowing as it arrives.
      setValue(Math.round(target * (1 - (1 - part) ** 3)));
      if (part < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    // Lands on the total even if frames stop, as they do in a background tab.
    const done = setTimeout(() => setValue(target), COUNT_MS + 100);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(done);
    };
  }, [target, running]);
  return value;
};

// `delay` leaves the last answer on show for a moment before covering it.
const GameOver = ({ title, score, newBest, detail, onRestart, delay = 1200 }) => {
  const t = useT();
  const [shown, setShown] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const value = useCountUp(score, shown);

  useEffect(() => {
    const timer = setTimeout(() => setShown(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Drawn into the game's card so that it covers the whole of it.
  const card = anchor?.closest('[data-game-card]');

  return (
    <span ref={setAnchor} className="contents">
      {shown && card && createPortal(
        <div role="dialog" aria-label={`${title} ${t('Score')}: ${score}`} className="game-over absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 overflow-y-auto rounded-2xl bg-dex-screen/95 p-3 text-center short:gap-0">
          <p className="text-2xl font-extrabold text-dex-red-dark sm:text-3xl short:text-lg">{title}</p>
          <p className="game-over-score text-8xl font-black leading-none tabular-nums sm:text-9xl short:text-7xl">{value}</p>
          <p className="text-sm font-bold uppercase tracking-widest text-neutral-600">{t('Points')}</p>
          {/* Holds its line so nothing moves when it appears. */}
          <p className="h-8 short:h-6">
            {newBest && value === score && <span className="game-over-best inline-block rounded-full bg-dex-yellow px-4 py-1 text-sm font-extrabold">{t('New best!')}</span>}
          </p>
          <div className="font-bold">{detail}</div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 short:mt-1">
            <button type="button" autoFocus onClick={onRestart} className="rounded-lg bg-dex-red px-6 py-3 text-lg font-bold text-white hover:bg-dex-red-dark short:py-1.5 short:text-base">
              {t('Play again')}
            </button>
            <Link to="/play" className="font-bold underline">{t('All games')}</Link>
          </div>
        </div>,
        card,
      )}
    </span>
  );
};

export default GameOver;
