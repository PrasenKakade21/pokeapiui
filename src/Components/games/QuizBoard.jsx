// The layout of a four-choice game. The picture takes whatever height is left over,
// and on short, wide screens it moves beside the answers.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useT } from '../../i18n/translate';
import { LIVES } from './useQuiz';
import GameOver from './GameOver';

const QuizBoard = ({ quiz, picture, prompt, options, correctId, ready, onPick, message, pokedexPath, nextLabel, pictureIsChoice = false }) => {
  const t = useT();
  const { picked, answered, over, newBest, score, lives, best, next, restart } = quiz;

  // Keys 1 to 4 pick an answer.
  useEffect(() => {
    const onKey = (e) => {
      const option = options[Number(e.key) - 1];
      if (option && ready && !answered && !e.ctrlKey && !e.metaKey && !e.altKey) onPick(option.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const optionClass = (id) => {
    if (answered && id === correctId) return 'bg-dex-green text-dex-ink';
    if (id === picked) return 'bg-dex-red text-white';
    return answered ? 'bg-dex-panel/60 text-neutral-600' : 'bg-dex-panel hover:bg-dex-yellow';
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-2 sm:gap-3">
      <div className="flex items-center justify-between gap-3 font-bold">
        <span>{t('Score')}: <span key={score} className={`text-2xl font-black tabular-nums short:text-xl ${score ? 'score-bump' : ''}`}>{score}</span></span>
        <span className="flex gap-1" role="img" aria-label={`${t('Lives')}: ${lives}`}>
          {Array.from({ length: LIVES }, (_, i) => (
            <Heart key={i} size={20} className={i < lives ? 'fill-dex-red text-dex-red' : 'text-neutral-400'} />
          ))}
        </span>
        <span>{t('Best')}: <span className="text-2xl font-black tabular-nums short:text-xl">{best}</span></span>
      </div>

      {/* When the picture is the choice, the question goes above it and there are no buttons. */}
      {pictureIsChoice && <p className="text-center text-lg font-bold leading-tight squat:text-base short:text-sm">{prompt}</p>}

      <div className="flex min-h-0 flex-1 flex-col gap-2 sm:gap-3 beside:flex-row">
        <div className={`relative min-h-0 min-w-0 flex-1 rounded-xl ${pictureIsChoice ? '' : 'bg-sky-100'}`}>{picture}</div>

        <div className="flex flex-col justify-center gap-2 sm:gap-3 beside:w-1/2 short:gap-1">
          {prompt && !pictureIsChoice && <p className="text-center font-bold leading-tight squat:text-sm">{prompt}</p>}
          {!pictureIsChoice && <div className="grid grid-cols-2 gap-2 sm:gap-3 short:gap-1">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                disabled={answered || !ready}
                onClick={() => onPick(option.id)}
                className={`rounded-lg px-2 py-2.5 sm:py-3 squat:py-2 short:py-1.5 font-bold leading-tight transition-colors ${optionClass(option.id)}`}
              >
                {option.label}
              </button>
            ))}
          </div>}

          {/* Kept at a fixed height so nothing jumps when the answer appears. */}
          <div className="flex h-[4.5rem] short:h-[3.75rem] flex-col items-center justify-center gap-1 text-center" aria-live="polite">
            {answered && (
              <>
                <p className="font-bold leading-tight">
                  {message}
                </p>
                {!over && <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    autoFocus
                    onClick={next}
                    className="rounded-lg bg-dex-red px-5 py-2 short:py-1 font-bold text-white hover:bg-dex-red-dark"
                  >
                    {nextLabel ?? t('Next Pokémon')}
                  </button>
                  <Link to={pokedexPath} target="_blank" rel="noopener" className="text-sm font-bold underline">{t('View in Pokédex')}</Link>
                </div>}
              </>
            )}
          </div>
        </div>
      </div>

      {over && (
        <GameOver
          title={t('Game over')}
          score={score}
          newBest={newBest}
          onRestart={restart}
          detail={<>{message} · <Link to={pokedexPath} target="_blank" rel="noopener" className="underline">{t('View in Pokédex')}</Link></>}
        />
      )}
    </div>
  );
};

export default QuizBoard;
