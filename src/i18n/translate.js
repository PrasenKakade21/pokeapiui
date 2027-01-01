// Looks up the app's own text. Anything without a translation is shown as written.
import { Fragment, createElement, useCallback } from 'react';
import { useLanguage } from './language';
import { COLUMNS, STRINGS } from './strings';
import { HEADINGS } from './headings';
import { romanize } from './romaji';

const TABLE = new Map(
  `${STRINGS.trim()}\n${HEADINGS.trim()}`.split('\n').map((line) => {
    const [english, ...values] = line.split('|');
    return [english, values];
  }),
);

const lookup = (key, lang) => {
  const row = TABLE.get(key);
  if (!row) return key;
  if (lang === 'ja-roma') return romanize(row[COLUMNS.indexOf('ja-hrkt')]);
  return row[COLUMNS.indexOf(lang === 'es-419' ? 'es' : lang)] ?? key;
};

// {name} placeholders are filled from vars. If any value is an element, an array of parts comes back.
const fill = (template, vars) => {
  const parts = template.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? vars[part] ?? '' : part));
  if (!Object.values(vars).some((v) => typeof v === 'object')) return parts.join('');
  return parts.map((part, i) => createElement(Fragment, { key: i }, part));
};

export const useT = () => {
  const { lang } = useLanguage();
  return useCallback(
    (key, vars) => {
      if (typeof key !== 'string') return key;
      const template = lookup(key, lang);
      return vars ? fill(template, vars) : template;
    },
    [lang],
  );
};
