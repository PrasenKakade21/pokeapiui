// The /play menu.
import { Link } from 'react-router-dom';
import { useT } from '../i18n/translate';
import GameScreen from '../Components/games/GameScreen';
import { GAMES } from '../Components/games/list';

const GameMenuPage = () => {
  const t = useT();
  return (
    <GameScreen title={t('Choose a game')}>
      <ul className="grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-2 sm:gap-3 short:grid-cols-4">
        {GAMES.map((game) => (
          <li key={game.slug} className="min-h-0">
            <Link
              to={`/play/${game.slug}`}
              className="flex h-full flex-col items-center justify-center gap-1 sm:gap-2 rounded-xl bg-dex-panel/60 p-2 text-center transition-colors hover:bg-dex-yellow short:gap-1 short:p-1"
            >
              <span className="flex h-11 w-11 sm:h-14 sm:w-14 squat:h-9 squat:w-9 shrink-0 items-center justify-center rounded-full bg-dex-red text-white">
                <game.Icon className="h-1/2 w-1/2" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base sm:text-xl font-extrabold leading-tight short:text-sm">{t(game.title)}</span>
                <span className="mt-0.5 block text-xs sm:text-sm leading-snug text-neutral-700 squat:hidden">{t(game.about)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </GameScreen>
  );
};

export default GameMenuPage;
