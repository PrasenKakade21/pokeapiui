// "Pokédex riddle": work out who a Pokédex entry is about, with the name blanked out.
import { useEffect } from 'react';
import useResource from '../../Hooks/useResource';
import { pickAll, useLanguage } from '../../i18n/language';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName } from '../../Utility/Utlity';
import { ErrorMessage } from '../ErrorMessage';
import pokemonIndex from '../../data/pokemonIndex.json';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { randomId, shuffle } from './shared';

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Removes the Pokémon's name, in any language, from its own entry.
const blank = (text, names) =>
  names.reduce((result, name) => result.replace(new RegExp(escape(name), 'gi'), '???'), text.replace(/\u00ad\s*/g, '').replace(/\s+/g, ' '));

const RiddleGame = ({ size }) => {
  const t = useT();
  const { lang } = useLanguage();
  const quiz = useQuiz(`pokedex-riddle-best-${size}`, (previous) => {
    let id = randomId(size);
    while (id === previous?.id) id = randomId(size);
    const ids = new Set([id]);
    while (ids.size < 4) ids.add(randomId(size));
    return { id, options: shuffle([...ids]), entry: Math.random() };
  });
  const { id, options, entry } = quiz.round;
  const { data, error } = useResource(`pokemon-species/${id}`);
  const entries = data ? pickAll(data.flavor_text_entries, lang) : [];
  const empty = Boolean(data) && entries.length === 0;

  useEffect(() => {
    if (empty) quiz.next();
  });

  if (error) return <ErrorMessage error={error} />;

  const slug = (n) => pokemonIndex[n - 1].name;
  const nameOf = (n) => <Name resource="pokemon-species" id={n} fallback={formatName(slug(n))} />;
  const text = entries.length
    ? blank(entries[Math.floor(entry * entries.length)].flavor_text, [...data.names.map((n) => n.name), slug(id)])
    : '…';

  return (
    <QuizBoard
      quiz={quiz}
      ready={entries.length > 0}
      correctId={id}
      onPick={(picked) => quiz.answer(picked, picked === id)}
      prompt={t('Who is this Pokédex entry about?')}
      options={options.map((n) => ({ id: n, label: nameOf(n) }))}
      message={quiz.right ? t('Correct!') : <>{t('It was')} {nameOf(id)}</>}
      pokedexPath={`/pokemon/${slug(id)}`}
      picture={
        <div className="absolute inset-0 flex overflow-y-auto p-3">
          <p className="m-auto text-center text-lg font-semibold leading-snug squat:text-base short:text-sm">{text}</p>
        </div>
      }
    />
  );
};

export default RiddleGame;
