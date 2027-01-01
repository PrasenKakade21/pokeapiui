// The language used for names and descriptions that come from PokéAPI.
import { createContext, useContext } from 'react';
import useResource from '../Hooks/useResource';

export const LANGUAGES = [
  { value: 'en', label: 'English', short: 'EN' },
  { value: 'ja', label: '日本語', short: 'JA' },
  { value: 'ja-hrkt', label: '日本語（かな）', short: 'かな' },
  { value: 'ja-roma', label: 'Japanese (romaji)', short: 'RO' },
  { value: 'ko', label: '한국어', short: 'KO' },
  { value: 'zh-hans', label: '简体中文', short: '简' },
  { value: 'zh-hant', label: '繁體中文', short: '繁' },
  { value: 'fr', label: 'Français', short: 'FR' },
  { value: 'de', label: 'Deutsch', short: 'DE' },
  { value: 'es', label: 'Español', short: 'ES' },
  { value: 'es-419', label: 'Español (Latinoamérica)', short: 'LA' },
  { value: 'it', label: 'Italiano', short: 'IT' },
  { value: 'pt-br', label: 'Português (Brasil)', short: 'PT' },
  { value: 'cs', label: 'Čeština', short: 'CS' },
];

export const LanguageContext = createContext({ lang: 'en', setLang: () => {} });
export const useLanguage = () => useContext(LanguageContext);

// PokéAPI is patchy for some languages, so try a close relative first.
const RELATED = { ja: 'ja-hrkt', 'ja-hrkt': 'ja', 'es-419': 'es' };

// The language code to use from these entries, or undefined if none is close.
const match = (entries, lang) =>
  [lang, RELATED[lang]].find((code) => entries?.some((e) => e.language.name === code));

// Every entry in the wanted language, falling back to English.
export const pickAll = (entries, lang) => {
  const code = match(entries, lang) ?? 'en';
  return entries?.filter((e) => e.language.name === code) ?? [];
};

// The first of them.
export const pick = (entries, lang) => pickAll(entries, lang)[0];

// The translated name, or nothing when there is only English.
export const translatedName = (entries, lang) => {
  const code = match(entries, lang);
  return code && entries.find((e) => e.language.name === code).name;
};

// A resource's translated name. English needs no request, so the fallback is used as is.
export const useLocalName = (resource, id, fallback) => {
  const { lang } = useLanguage();
  const { data } = useResource(lang !== 'en' && id ? `${resource}/${id}/` : null);
  return translatedName(data?.names, lang) ?? fallback;
};
