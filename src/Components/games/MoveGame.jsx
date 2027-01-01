// "Move master": name a move's type, or say which of two moves hits harder.
import { useEffect } from 'react';
import useResource from '../../Hooks/useResource';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName, getTypeColor } from '../../Utility/Utlity';
import { ErrorMessage } from '../ErrorMessage';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { TYPES, randomId, shuffle } from './shared';

// Moves up to here are the ordinary ones, before Z-Moves and Max Moves.
const MOVES = 621;

const MoveGame = () => {
  const t = useT();
  const quiz = useQuiz('pokedex-move-best', () => {
    const first = randomId(MOVES);
    let second = randomId(MOVES);
    while (second === first) second = randomId(MOVES);
    return { ids: [first, second], power: Math.random() < 0.5, types: shuffle(TYPES), order: shuffle([0, 1, 2, 3]) };
  });
  const { ids, power, types, order } = quiz.round;
  const a = useResource(`move/${ids[0]}`);
  const b = useResource(power ? `move/${ids[1]}` : null);
  const loaded = Boolean(a.data && (!power || b.data));
  // Status moves have no power, and equal power has no right answer.
  const unusable = loaded && power && (!a.data.power || !b.data.power || a.data.power === b.data.power);

  useEffect(() => {
    if (unusable) quiz.next();
  });

  if (a.error || b.error) return <ErrorMessage error={a.error || b.error} />;

  const ready = loaded && !unusable;
  const moves = power ? [a.data, b.data] : [a.data];
  const nameOf = (move, n) => <Name resource="move" id={n} fallback={move ? formatName(move.name) : '…'} />;
  const typeName = (type) => <Name resource="type" id={type} fallback={formatName(type)} />;

  let correct;
  // Blank buttons hold the space while the move loads.
  let options = Array.from({ length: power ? 2 : 4 }, (_, i) => ({ id: `wait-${i}`, label: "…" }));
  if (ready && power) {
    correct = ids[a.data.power > b.data.power ? 0 : 1];
    options = ids.map((n, i) => ({ id: n, label: nameOf(moves[i], n) }));
  } else if (ready) {
    correct = a.data.type.name;
    const list = [correct, ...types.filter((type) => type !== correct).slice(0, 3)];
    options = order.map((i) => ({
      id: list[i],
      label: (
        <span className="flex items-center justify-center gap-2">
          <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-white ${getTypeColor(list[i])}`} />
          {typeName(list[i])}
        </span>
      ),
    }));
  }

  const answerName = ready && (power ? nameOf(correct === ids[0] ? a.data : b.data, correct) : typeName(correct));

  return (
    <QuizBoard
      quiz={quiz}
      ready={ready}
      correctId={correct}
      onPick={(picked) => quiz.answer(picked, picked === correct)}
      prompt={power ? t('Which move has more power?') : t('What type is this move?')}
      options={options}
      message={ready && (quiz.right ? t('Correct!') : <>{t('It was')} {answerName}</>)}
      nextLabel={t('Next')}
      pokedexPath={`/move/${a.data?.name ?? ids[0]}`}
      picture={
        <div className={`absolute inset-0 grid items-center gap-2 p-2 text-center ${power ? 'grid-cols-2' : ''}`}>
          {(power ? ids : [ids[0]]).map((n, i) => (
            <div key={n}>
              <p className="text-2xl font-extrabold leading-tight sm:text-3xl short:text-lg">{nameOf(moves[i], n)}</p>
              {power && <p className="mt-1 text-sm font-bold">{quiz.answered && moves[i] ? moves[i].power : '?'}</p>}
            </div>
          ))}
        </div>
      }
    />
  );
};

export default MoveGame;
