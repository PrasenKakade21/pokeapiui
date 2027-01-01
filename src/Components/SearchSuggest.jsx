// Suggestion list under a search box, used instead of the browser's <datalist>.
import { useId, useState } from 'react';

const SearchSuggest = ({ value, onChange, onPick, suggestions, children, ...inputProps }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listId = useId();

  const needle = value.trim().toLowerCase().replace(/\s+/g, '-');
  const matches = needle ? suggestions.filter((s) => s.value.includes(needle)).slice(0, 8) : [];
  const shown = open && matches.length > 0;

  const pick = (match) => {
    setOpen(false);
    onPick(match.value);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, matches.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && shown) {
      e.preventDefault();
      pick(matches[Math.max(active, 0)]);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <>
      {children}
      <input
        {...inputProps}
        type="text"
        value={value}
        onChange={(e) => {
          onChange(e);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={shown}
        aria-controls={listId}
        autoComplete="off"
      />
      {shown && (
        <ul id={listId} role="listbox" className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-lg border border-dex-panel bg-dex-screen py-1 shadow-xl">
          {matches.map((match, i) => (
            <li
              key={match.value}
              role="option"
              aria-selected={i === active}
              // Keep focus in the input so the list does not close before the click lands.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(match)}
              onMouseMove={() => setActive(i)}
              className={`cursor-pointer px-4 py-2 text-sm ${i === active ? 'bg-dex-panel text-dex-ink' : 'text-neutral-700'}`}
            >
              {match.label}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default SearchSuggest;
