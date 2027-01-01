// "Higher or lower": pick which of two Pokémon has more of something.
import { useEffect } from 'react';
import { artworkUrl } from '../../API/resources';
import useResource from '../../Hooks/useResource';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName } from '../../Utility/Utlity';
import { ErrorMessage } from '../ErrorMessage';
import pokemonIndex from '../../data/pokemonIndex.json';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { randomId } from './shared';

const baseStat = (data, name) => data.stats.find((s) => s.stat.name === name).base_stat;

// The API gives weight in hectograms and height in decimetres.
const STATS = [
  { question: 'Which is heavier?', read: (d) => d.weight, show: (v) => `${v / 10} kg` },
  { question: 'Which is taller?', read: (d) => d.height, show: (v) => `${v / 10} m` },
  { question: 'Which has more Attack?', read: (d) => baseStat(d, 'attack'), show: (v) => v },
];

const CompareGame = ({ size }) => {
  const t = useT();
  const quiz = useQuiz(`pokedex-compare-best-${size}`, () => {
    const first = randomId(size);
    let second = randomId(size);
    while (second === first) second = randomId(size);
    return { ids: [first, second], stat: Math.floor(Math.random() * STATS.length) };
  });
  const { ids } = quiz.round;
  const stat = STATS[quiz.round.stat];
  const a = useResource(`pokemon/${ids[0]}`);
  const b = useResource(`pokemon/${ids[1]}`);
  const values = a.data && b.data ? [stat.read(a.data), stat.read(b.data)] : null;
  const tied = values !== null && values[0] === values[1];

  // A tie has no right answer, so draw again.
  useEffect(() => {
    if (tied) quiz.next();
  });

  if (a.error || b.error) return <ErrorMessage error={a.error || b.error} />;

  const slug = (n) => pokemonIndex[n - 1].name;
  const nameOf = (n) => <Name resource="pokemon-species" id={n} fallback={formatName(slug(n))} />;
  const winner = values && ids[values[0] > values[1] ? 0 : 1];

  const ready = values !== null && !tied;
  const pick = (picked) => quiz.answer(picked, picked === winner);

  const cardClass = (n) => {
    if (quiz.answered && n === winner) return 'bg-dex-green';
    if (n === quiz.picked) return 'bg-dex-red text-white';
    return quiz.answered ? 'bg-sky-100 opacity-70' : 'bg-sky-100 hover:bg-dex-yellow hover:-translate-y-1';
  };

  return (
    <QuizBoard
      quiz={quiz}
      ready={ready}
      correctId={winner}
      onPick={pick}
      pictureIsChoice
      prompt={t(stat.question)}
      options={ids.map((n) => ({ id: n }))}
      message={winner && (quiz.right ? t('Correct!') : <>{t('It was')} {nameOf(winner)}</>)}
      pokedexPath={`/pokemon/${slug(winner ?? ids[0])}`}
      picture={
        <div className="absolute inset-0 grid grid-cols-2 gap-3 pt-1">
          {ids.map((n, i) => (
            <button
              key={n}
              type="button"
              disabled={quiz.answered || !ready}
              onClick={() => pick(n)}
              className={`flex min-h-0 min-w-0 flex-col items-center rounded-2xl border border-dex-ink/15 p-2 transition sm:p-3 short:p-1 ${cardClass(n)}`}
            >
              <span className="relative block min-h-0 w-full flex-1">
                <img src={artworkUrl(n)} alt="" draggable="false" className="absolute inset-0 h-full w-full object-contain select-none" />
              </span>
              <span className="text-base font-extrabold leading-tight sm:text-xl short:text-sm">{nameOf(n)}</span>
              <span className="h-5 text-sm font-bold leading-5">{quiz.answered && values ? stat.show(values[i]) : '?'}</span>
            </button>
          ))}
        </div>
      }
    />
  );
};

export default CompareGame;
