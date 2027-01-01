// Every game, shown on the /play menu and served at /play/<slug>.
// A new game also needs its address added to public/_redirects.
import { ArrowUpDown, BookOpen, Grid2x2, Swords, VenetianMask, Volume2, Zap } from 'lucide-react';
import GuessGame from './GuessGame';
import TypeGame from './TypeGame';
import MemoryGame from './MemoryGame';
import CryGame from './CryGame';
import CompareGame from './CompareGame';
import RiddleGame from './RiddleGame';
import MoveGame from './MoveGame';

export const GAMES = [
  { slug: 'whos-that-pokemon', title: "Who's that Pokémon?", about: 'Name the Pokémon from its silhouette.', Icon: VenetianMask, Game: GuessGame },
  { slug: 'type-battle', title: 'Type battle', about: 'Pick the attack type that hits hardest.', Icon: Swords, Game: TypeGame },
  { slug: 'memory-match', title: 'Memory match', about: 'Turn over cards and find all eight pairs.', Icon: Grid2x2, Game: MemoryGame },
  { slug: 'guess-the-cry', title: 'Guess the cry', about: 'Listen to a cry and say who made it.', Icon: Volume2, Game: CryGame },
  { slug: 'higher-or-lower', title: 'Higher or lower', about: 'Which of two Pokémon has more?', Icon: ArrowUpDown, Game: CompareGame },
  { slug: 'pokedex-riddle', title: 'Pokédex riddle', about: 'Work out who the entry describes.', Icon: BookOpen, Game: RiddleGame },
  { slug: 'move-master', title: 'Move master', about: 'Test what you know about moves.', Icon: Zap, Game: MoveGame, noPool: true },
];
