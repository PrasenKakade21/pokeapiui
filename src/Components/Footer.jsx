// Page footer: a strip of grass with the soil, and the site links, underneath.
import { useT } from '../i18n/translate';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const COLUMNS = [
  ['Browse', [['Pokédex', '/'], ['Items', '/items'], ['Berries', '/items?category=berries'], ['Machines (TMs)', '/items?category=machines'], ['Contests', '/contests'], ['Play', '/play']]],
  ['World', [['Locations', '/explore/region'], ['Games', '/explore/generation'], ['Evolution', '/explore/evolution-chain'], ['Encounters', '/explore/encounter-method']]],
  ['Battle', [['Moves', '/moves'], ['Types', '/explore/type'], ['Abilities', '/explore/ability'], ['Natures', '/explore/nature'], ['All data', '/explore']]],
];

const linkClass = 'inline-block py-1 hover:text-amber-300 hover:underline';

const Footer = () => {
  const t = useT();
  return (
  <footer>
    <div className="grass-footer" aria-hidden="true" />
    <div className="dirt-footer">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 pb-6 pt-12 md:grid-cols-5">
        <div className="col-span-2">
          <p className="text-xl font-bold">Pokédex Network</p>
          <p className="mt-2 max-w-sm text-sm text-amber-100/90">
            {t('Explore Pokémon, moves, items and the world they live in.')} {t('Data source:')}{' '}
            <a href="https://pokeapi.co" target="_blank" rel="noreferrer" className="font-semibold underline hover:text-amber-300">PokéAPI</a>.
          </p>
        </div>
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={t(title)}>
            <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-amber-300">{t(title)}</h2>
            <ul className="text-sm">
              {links.map(([text, to]) => (
                <li key={to}><Link to={to} onClick={() => window.scrollTo(0, 0)} className={linkClass}>{t(text)}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 border-t border-amber-100/20 px-4 sm:px-6 py-4 text-center text-xs text-amber-100/80 sm:flex-row sm:justify-between sm:text-left">
        <p>{t('Fan-made project, not affiliated with Nintendo, Game Freak or The Pokémon Company. Pokémon names and artwork belong to their owners.')}</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 font-bold text-amber-950 hover:bg-amber-300">
          <ArrowUp size={14} /> {t('Back to top')}
        </button>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
