// "Who's that Pokémon?": name the Pokémon from its silhouette.
import { useState } from 'react';
import { artworkUrl } from '../../API/resources';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName } from '../../Utility/Utlity';
import pokemonIndex from '../../data/pokemonIndex.json';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { randomId, shuffle } from './shared';

const GuessGame = ({ size }) => {
  const t = useT();
  const [loadedId, setLoadedId] = useState(null);
  const quiz = useQuiz(`pokedex-game-best-${size}`, (previous) => {
    let id = randomId(size);
    while (id === previous?.id) id = randomId(size);
    const ids = new Set([id]);
    while (ids.size < 4) ids.add(randomId(size));
    return { id, options: shuffle([...ids]) };
  });
  const { id, options } = quiz.round;

  // The index lists species in Pokédex order, so position 0 is number 1.
  const slug = (n) => pokemonIndex[n - 1].name;
  const nameOf = (n) => <Name resource="pokemon-species" id={n} fallback={formatName(slug(n))} />;

  return (
    <QuizBoard
      quiz={quiz}
      ready={loadedId === id}
      correctId={id}
      onPick={(picked) => quiz.answer(picked, picked === id)}
      options={options.map((n) => ({ id: n, label: nameOf(n) }))}
      message={quiz.right ? t('Correct!') : <>{t('It was')} {nameOf(id)}</>}
      pokedexPath={`/pokemon/${slug(id)}`}
      picture={
        <img
          key={id}
          src={artworkUrl(id)}
          alt={quiz.answered ? formatName(slug(id)) : t('Mystery Pokémon silhouette')}
          draggable="false"
          onLoad={() => setLoadedId(id)}
          onError={quiz.next}
          className={`absolute inset-0 h-full w-full object-contain p-3 select-none ${quiz.answered ? 'brightness-100 transition duration-500' : 'brightness-0'}`}
        />
      }
    />
  );
};

export default GuessGame;
