// A dropdown with a search box, used instead of the browser's <select>.
import { useT } from '../i18n/translate';
import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

const SearchSelect = ({ value, onChange, options, placeholder, alignRight = false, className = '', hideEmpty = false, display, buttonClassName }) => {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const list = useRef(null);
  const trigger = useRef(null);
  const listId = useId();

  const all = hideEmpty ? options : [{ value: '', label: t(placeholder) }, ...options];
  const needle = query.trim().toLowerCase();
  const matches = needle ? all.filter((o) => o.value && `${o.label} ${o.value}`.toLowerCase().includes(needle)) : all;
  const selected = all.find((o) => o.value === value) ?? all[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!root.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const show = () => {
    setQuery('');
    setActive(Math.max(0, all.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    trigger.current.focus();
  };

  const pick = (option) => {
    close();
    if (option.value !== value) onChange(option.value);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (matches[active]) pick(matches[active]);
    } else if (e.key === 'Escape') {
      close();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={root} className={`relative min-w-0 ${className}`}>
      <button
        ref={trigger}
        type="button"
        onClick={() => (open ? close() : show())}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t(placeholder)}
        className={buttonClassName ?? "flex w-full items-center justify-between gap-2 rounded-lg border border-transparent bg-dex-panel/60 px-3 sm:px-4 py-3 text-left text-dex-ink hover:bg-neutral-300 focus:border-dex-blue focus:outline-none"}
      >
        <span className="truncate">{display ?? selected.label}</span>
        <ChevronDown size={16} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className={`absolute ${alignRight ? 'right-0' : 'left-0'} z-50 mt-2 w-full min-w-56 max-w-[calc(100vw-3rem)] rounded-lg border border-dex-panel bg-dex-screen shadow-xl`}>
          <div className="relative border-b border-dex-ink/15">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600" />
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder={t('Search…')}
              aria-label={`${t('Search')}: ${t(placeholder)}`}
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={matches[active] ? `${listId}-${active}` : undefined}
              className="w-full bg-transparent py-2 pl-9 pr-3 text-dex-ink outline-none placeholder:text-neutral-500"
            />
          </div>
          <ul ref={list} id={listId} role="listbox" className="max-h-64 overflow-y-auto py-1">
            {matches.map((option, i) => (
              <li
                key={option.value}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={option.value === value}
                onClick={() => pick(option)}
                onMouseMove={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm ${i === active ? 'bg-dex-panel text-dex-ink' : 'text-neutral-700'}`}
              >
                <span className="break-words">{option.label}</span>
                {option.value === value && <Check size={14} className="shrink-0 text-dex-red-dark" />}
              </li>
            ))}
          </ul>
          {matches.length === 0 && <p className="px-3 py-2 text-sm text-neutral-500">{t('No matches')}</p>}
        </div>
      )}
    </div>
  );
};

export default SearchSelect;
