// Building blocks shared by the Pokédex-style pages.
import { useT } from '../i18n/translate';
import { ArrowLeft } from 'lucide-react';

export const PageHero = ({ title, children }) => {
  const t = useT();
  return (
  <header className="on-sky py-6 sm:py-10 text-center">
    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tighter">{t(title)}</h1>
    <p className="mx-auto mt-2 max-w-2xl text-base sm:text-lg">{t(children)}</p>
  </header>
  );
};

export const BackButton = ({ onClick, children = 'Back' }) => {
  const t = useT();
  return (
  <button type="button" onClick={onClick} className="on-sky mb-4 flex items-center gap-2 font-semibold hover:underline">
    <ArrowLeft size={20} /> {t(children)}
  </button>
  );
};

export const Panel = ({ title, children, className = '' }) => {
  const t = useT();
  return (
  <section className={`min-w-0 rounded-2xl bg-dex-panel/40 p-4 ${className}`}>
    {title && <h2 className="mb-3 text-lg font-extrabold text-dex-ink">{t(title)}</h2>}
    {children}
  </section>
  );
};

// The grey bezel with a coloured screen inside.
export const Screen = ({ tint = 'bg-dex-screen', children }) => (
  <div className="rounded-2xl bg-dex-panel p-3 shadow-inner">
    <div className={`flex aspect-square items-center justify-center rounded-xl ${tint}`}>{children}</div>
  </div>
);

export const Fact = ({ label, children }) => {
  const t = useT();
  return (
  <div className="min-w-0 rounded-lg bg-dex-panel/60 p-3">
    <dt className="text-xs font-semibold uppercase text-neutral-600">{t(label)}</dt>
    <dd className="mt-1 font-bold text-dex-ink break-words">{children}</dd>
  </div>
  );
};

export const Meter = ({ label, value, max, suffix = '', color = 'bg-dex-blue' }) => {
  const t = useT();
  return (
  <div>
    <div className="mb-1 flex justify-between text-sm">
      <span className="font-semibold text-neutral-700 capitalize">{t(label)}</span>
      <span className="font-extrabold text-dex-ink">{value === null || value === undefined ? '—' : `${value}${suffix}`}</span>
    </div>
    <div className="h-3 overflow-hidden rounded-full bg-dex-panel">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(((value ?? 0) / max) * 100, 100)}%` }} />
    </div>
  </div>
  );
};
