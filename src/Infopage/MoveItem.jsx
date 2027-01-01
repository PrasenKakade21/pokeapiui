import { useT } from '../i18n/translate';
import Name from '../i18n/Name';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { formatName } from '../Utility/Utlity';

const METHODS = { 'level-up': 'Level up', machine: 'TM', egg: 'Egg', tutor: 'Tutor' };
const versionId = (detail) => Number(detail.version_group.url.split('/').at(-2));

export function MoveItem({ moves }) {
  const t = useT();
  const [method, setMethod] = useState('level-up');
  const [search, setSearch] = useState('');

  // How each move is learned in the newest game that has it.
  const rows = moves.map(({ move, version_group_details: details }) => {
    const latest = details.reduce((a, b) => (versionId(b) > versionId(a) ? b : a));
    return { name: move.name, method: latest.move_learn_method.name, level: latest.level_learned_at, game: latest.version_group.name };
  });
  const order = (m) => { const i = Object.keys(METHODS).indexOf(m); return i < 0 ? 99 : i; };
  const methods = [...new Set(rows.map((r) => r.method))].sort((a, b) => order(a) - order(b));
  const active = methods.includes(method) ? method : methods[0];
  const query = search.trim().toLowerCase().replace(/\s+/g, '-');
  // A search looks through every method.
  const shown = rows
    .filter((r) => (query ? r.name.includes(query) : r.method === active))
    .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('Search moves')}
        aria-label={t('Search moves')}
        className="mb-3 w-full rounded-full border border-transparent bg-dex-panel/60 px-4 py-2 text-dex-ink outline-none placeholder:text-neutral-500 focus:border-dex-blue"
      />
      {!query && (
        <div className="mb-3 flex flex-wrap gap-2">
          {methods.map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              aria-pressed={m === active}
              className={`rounded-full px-3 py-1 text-sm font-semibold ${m === active ? 'bg-dex-ink text-white' : 'bg-dex-panel text-dex-ink hover:bg-neutral-300'}`}
            >
              {t(METHODS[m] ?? formatName(m))} ({rows.filter((r) => r.method === m).length})
            </button>
          ))}
        </div>
      )}
      <ul className="max-h-96 space-y-1 overflow-y-auto pr-1">
        {shown.map((r) => (
          <li key={r.name}>
            <Link to={`/move/${r.name}`} className="flex items-center gap-3 rounded-lg bg-dex-panel/60 px-3 py-2 hover:bg-neutral-300">
              <span className="w-14 shrink-0 text-xs font-bold text-neutral-600">
                {r.method === 'level-up' ? t('Lv. {n}', { n: r.level || 1 }) : t(METHODS[r.method] ?? formatName(r.method))}
              </span>
              <span className="min-w-0 flex-1 font-semibold text-dex-ink break-words"><Name resource="move" id={r.name} fallback={formatName(r.name)} /></span>
              <span className="hidden sm:block text-xs text-neutral-500">{formatName(r.game)}</span>
              <ChevronRight size={16} className="shrink-0 text-neutral-500" />
            </Link>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="text-sm text-neutral-600">{t('No moves found.')}</p>}
    </div>
  );
}
