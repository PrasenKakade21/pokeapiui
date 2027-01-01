// Score, lives and rounds for the four-choice games.
import { useState } from 'react';
import { readBest, saveBest } from './shared';

export const LIVES = 3;
const POINTS = 100;

const useQuiz = (bestKey, makeRound) => {
  const start = () => {
    const best = readBest(bestKey);
    return { round: makeRound(), picked: null, right: false, score: 0, lives: LIVES, best, startBest: best };
  };
  const [game, setGame] = useState(start);
  const answered = game.picked !== null;

  return {
    ...game,
    answered,
    over: answered && game.lives === 0,
    newBest: game.score > game.startBest,
    answer: (picked, right) => {
      if (answered) return;
      const score = game.score + (right ? POINTS : 0);
      if (score > game.best) saveBest(bestKey, score);
      setGame({ ...game, picked, right, score, lives: game.lives - (right ? 0 : 1), best: Math.max(game.best, score) });
    },
    next: () => setGame({ ...game, picked: null, round: makeRound(game.round) }),
    restart: () => setGame(start()),
  };
};

export default useQuiz;
