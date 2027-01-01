// Generic access to every PokéAPI resource.
export const BASE = 'https://pokeapi.co/api/v2';
const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites';

const cache = new Map();

export const getJson = (path) => {
  if (!cache.has(path)) {
    const request = fetch(`${BASE}/${path}`).then((response) => {
      if (!response.ok) throw new Error(`Could not load "${path}" (${response.status}).`);
      return response.json();
    });
    request.catch(() => cache.delete(path));
    cache.set(path, request);
  }
  return cache.get(path);
};

export const parseRef = (url) => {
  const match = /\/api\/v2\/([a-z-]+)\/([^/]+)\/?$/.exec(url || '');
  return match ? { resource: match[1], id: match[2] } : null;
};

// Resources that have their own hand-made page.
const dedicated = {
  pokemon: 'pokemon',
  'pokemon-species': 'pokemon',
  ability: 'ability',
  type: 'type',
  move: 'move',
  item: 'item',
  characteristic: 'characteristic',
};

export const routeFor = (resource, id) =>
  dedicated[resource] ? `/${dedicated[resource]}/${id}` : `/explore/${resource}/${id}`;

export const artworkUrl = (id) => `${SPRITES}/pokemon/other/official-artwork/${id}.png`;
export const spriteUrl = (id) => `${SPRITES}/pokemon/${id}.png`;

export const thumbFor = (resource, id, name) => {
  if (resource === 'pokemon' || resource === 'pokemon-species') return spriteUrl(id);
  if (resource === 'item' && name) return `${SPRITES}/items/${name}.png`;
  return null;
};

export const label = (key) => String(key).replace(/[-_]/g, ' ');

export const englishName = (data) => data?.names?.find((n) => n.language.name === 'en')?.name;

export const CATALOG = [
  ['Pokémon', ['pokemon', 'pokemon-species', 'pokemon-form', 'pokemon-color', 'pokemon-shape', 'pokemon-habitat', 'egg-group', 'gender', 'growth-rate', 'nature', 'stat', 'characteristic', 'ability', 'type']],
  ['Evolution', ['evolution-chain', 'evolution-trigger', 'evolution-variable']],
  ['Moves', ['move', 'move-ailment', 'move-battle-style', 'move-category', 'move-damage-class', 'move-learn-method', 'move-target', 'machine']],
  ['Items & Berries', ['item', 'item-attribute', 'item-category', 'item-fling-effect', 'item-pocket', 'berry', 'berry-firmness', 'berry-flavor', 'currency']],
  ['World', ['region', 'location', 'location-area', 'pal-park-area']],
  ['Games', ['generation', 'pokedex', 'version', 'version-group']],
  ['Encounters', ['encounter-method', 'encounter-condition', 'encounter-condition-value']],
  ['Contests', ['contest-type', 'contest-effect', 'super-contest-effect', 'pokeathlon-stat']],
  ['About the API', ['language', 'meta']],
];
