// "Type battle": pick the attack type that is super effective against the Pokémon shown.
import { useEffect, useMemo, useState } from 'react';
import { artworkUrl, getJson } from '../../API/resources';
import useResource from '../../Hooks/useResource';
import { useT } from '../../i18n/translate';
import Name from '../../i18n/Name';
import { formatName, getTypeColor } from '../../Utility/Utlity';
import { ErrorMessage } from '../ErrorMessage';
import TypeChips from '../TypeChips';
import pokemonIndex from '../../data/pokemonIndex.json';
import QuizBoard from './QuizBoard';
import useQuiz from './useQuiz';
import { TYPES, randomId, shuffle } from './shared';

// How much damage an attack does to a Pokémon with these types.
const multiplier = (relations, defending) => {
  const has = (list, type) => list.some((entry) => entry.name === type);
  return defending.reduce((total, type) => {
    if (has(relations.no_damage_to, type)) return 0;
    if (has(relations.double_damage_to, type)) return total * 2;
    if (has(relations.half_damage_to, type)) return total / 2;
    return total;
  }, 1);
};

// Every type's damage relations, loaded once.
const useTypeChart = () => {
  const [state, setState] = useState({ chart: null, error: null });
  useEffect(() => {
    let active = true;
    Promise.all(TYPES.map((type) => getJson(`type/${type}`)))
      .then((all) => active && setState({ chart: all.map((data, i) => [TYPES[i], data.damage_relations]), error: null }))
      .catch((err) => active && setState({ chart: null, error: err.message }));
    return () => {
      active = false;
    };
  }, []);
  return state;
};

const TypeGame = ({ size }) => {
  const t = useT();
  const quiz = useQuiz(`pokedex-type-best-${size}`, (previous) => {
    let id = randomId(size);
    while (id === previous?.id) id = randomId(size);
    // The orders are drawn now so the choices do not reshuffle on every render.
    return { id, strong: shuffle(TYPES), weak: shuffle(TYPES), order: shuffle([0, 1, 2, 3]) };
  });
  const { id, strong, weak, order } = quiz.round;
  const { chart, error: chartError } = useTypeChart();
  const { data: pokemon, error } = useResource(`pokemon/${id}`);

  const choices = useMemo(() => {
    if (!chart || !pokemon) return null;
    const defending = pokemon.types.map(({ type }) => type.name);
    const power = new Map(chart.map(([type, relations]) => [type, multiplier(relations, defending)]));
    const correct = strong.find((type) => power.get(type) > 1);
    const wrong = weak.filter((type) => power.get(type) <= 1).slice(0, 3);
    const list = [correct, ...wrong];
    return { correct, options: order.map((i) => list[i]) };
  }, [chart, pokemon, strong, weak, order]);

  if (chartError || error) return <ErrorMessage error={chartError || error} />;

  const slug = pokemonIndex[id - 1].name;
  const name = <Name resource="pokemon-species" id={id} fallback={formatName(slug)} />;
  const typeName = (type) => <Name resource="type" id={type} fallback={formatName(type)} />;

  return (
    <QuizBoard
      quiz={quiz}
      ready={Boolean(choices)}
      correctId={choices?.correct}
      onPick={(picked) => quiz.answer(picked, picked === choices.correct)}
      prompt={t('Which type is super effective against {name}?', { name })}
      options={(choices?.options ?? []).map((type) => ({
        id: type,
        label: (
          <span className="flex items-center justify-center gap-2">
            <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ring-2 ring-white ${getTypeColor(type)}`} />
            {typeName(type)}
          </span>
        ),
      }))}
      message={choices && (quiz.right ? t('Super effective!') : <>{t('It was')} {typeName(choices.correct)}</>)}
      pokedexPath={`/pokemon/${slug}`}
      picture={
        <>
          <img
              key={id}
              src={artworkUrl(id)}
              alt={formatName(slug)}
              draggable="false"
              className="absolute inset-0 h-full w-full object-contain p-2 select-none"
          />
          {pokemon && <TypeChips types={pokemon.types} className="absolute bottom-1 left-1 flex-col items-start" />}
        </>
      }
    />
  );
};

export default TypeGame;
