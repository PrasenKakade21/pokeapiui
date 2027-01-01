// "Guess the cry": listen, then pick the Pokémon that made the sound.
import { useEffect, useRef } from 'react';
import { Volume2 } from 'lucide-react';
import { artworkUrl } from '../../API/resources';
import useResource from '../../Hooks/useResource';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName } from '../../Utility/Utlity';
import { ErrorMessage } from '../ErrorMessage';
import pokemonIndex from '../../data/pokemonIndex.json';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { randomId, shuffle } from './shared';

const CryGame = ({ size }) => {
  const t = useT();
  const audio = useRef(null);
  const quiz = useQuiz(`pokedex-cry-best-${size}`, (previous) => {
    let id = randomId(size);
    while (id === previous?.id) id = randomId(size);
    const ids = new Set([id]);
    while (ids.size < 4) ids.add(randomId(size));
    return { id, options: shuffle([...ids]) };
  });
  const { id, options } = quiz.round;
  const { data, error } = useResource(`pokemon/${id}`);
  const url = data?.cries?.latest || data?.cries?.legacy;
  const silent = Boolean(data) && !url;

  useEffect(() => {
    if (silent) quiz.next();
  });

  useEffect(() => {
    if (!url) return undefined;
    const cry = new Audio(url);
    cry.volume = 0.4;
    audio.current = cry;
    // Browsers may block sound until the page has been clicked; the button still works.
    cry.play().catch(() => {});
    return () => cry.pause();
  }, [url]);

  const replay = () => {
    if (!audio.current) return;
    audio.current.currentTime = 0;
    audio.current.play().catch(() => {});
  };

  if (error) return <ErrorMessage error={error} />;

  const slug = (n) => pokemonIndex[n - 1].name;
  const nameOf = (n) => <Name resource="pokemon-species" id={n} fallback={formatName(slug(n))} />;

  return (
    <QuizBoard
      quiz={quiz}
      ready={Boolean(url)}
      correctId={id}
      onPick={(picked) => quiz.answer(picked, picked === id)}
      prompt={t('Listen, then pick the Pokémon.')}
      options={options.map((n) => ({ id: n, label: nameOf(n) }))}
      message={quiz.right ? t('Correct!') : <>{t('It was')} {nameOf(id)}</>}
      pokedexPath={`/pokemon/${slug(id)}`}
      picture={
        <div className="absolute inset-0 flex items-center justify-center gap-3 p-2">
          {quiz.answered && (
            <div className="relative h-full flex-1">
              <img src={artworkUrl(id)} alt={formatName(slug(id))} draggable="false" className="absolute inset-0 h-full w-full object-contain select-none" />
            </div>
          )}
          <button
            type="button"
            onClick={replay}
            disabled={!url}
            aria-label={t('Play the cry')}
            className={`flex shrink-0 items-center justify-center rounded-full bg-dex-red text-white hover:bg-dex-red-dark disabled:opacity-50 ${quiz.answered ? 'h-12 w-12' : 'aspect-square h-3/4 max-h-32'}`}
          >
            <Volume2 className="h-1/2 w-1/2" aria-hidden="true" />
          </button>
        </div>
      }
    />
  );
};

export default CryGame;
