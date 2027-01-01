import { label } from '../API/resources';

// Each condition is [text, values]; a value written as [resource, name] is shown translated.
const describeOne = (d) => {
  const trigger = d.trigger?.name;
  const parts = [];
  const add = (key, vars) => parts.push(vars ? [key, vars] : [key]);
  const named = (key, resource, ref) => add(key, { name: [resource, ref.name] });
  if (trigger === 'level-up') add(d.min_level ? 'level {n}' : 'level up', d.min_level ? { n: d.min_level } : undefined);
  else if (trigger === 'use-item') {
    if (d.item) named('use {name}', 'item', d.item);
    else add('use item');
  } else if (trigger) add(label(trigger));
  if (trigger !== 'level-up' && d.min_level) add('level {n}', { n: d.min_level });
  if (d.held_item) named('holding {name}', 'item', d.held_item);
  if (d.known_move) named('knowing {name}', 'move', d.known_move);
  if (d.known_move_type) named('knowing a {name} move', 'type', d.known_move_type);
  if (d.used_move) named('after using {name}', 'move', d.used_move);
  if (d.min_move_count) add('{n} times', { n: d.min_move_count });
  if (d.min_steps) add('{n} steps', { n: d.min_steps });
  if (d.min_damage_taken) add('{n}+ damage taken', { n: d.min_damage_taken });
  if (d.min_happiness) add('friendship {n}+', { n: d.min_happiness });
  if (d.min_affection) add('affection {n}+', { n: d.min_affection });
  if (d.min_beauty) add('beauty {n}+', { n: d.min_beauty });
  if (d.location) named('at {name}', 'location', d.location);
  if (d.region) named('in {name}', 'region', d.region);
  if (d.time_of_day) add(label(d.time_of_day));
  if (d.gender === 1) add('female');
  if (d.gender === 2) add('male');
  if (d.party_species) named('with {name} in party', 'pokemon-species', d.party_species);
  if (d.party_type) named('with a {name} type in party', 'type', d.party_type);
  if (d.trade_species) named('for {name}', 'pokemon-species', d.trade_species);
  if (d.relative_physical_stats === 1) add('attack > defense');
  if (d.relative_physical_stats === -1) add('attack < defense');
  if (d.relative_physical_stats === 0) add('attack = defense');
  if (d.needs_overworld_rain) add('while raining');
  if (d.turn_upside_down) add('console upside down');
  if (d.needs_multiplayer) add('in multiplayer');
  return parts;
};

// PokéAPI lists one entry per game; prefer the current ones and drop repeats.
export const describeEvolution = (details = []) => {
  const current = details.filter((d) => d.is_default);
  const unique = new Map((current.length ? current : details).map(describeOne).map((parts) => [JSON.stringify(parts), parts]));
  return [...unique.values()].filter((parts) => parts.length);
};
