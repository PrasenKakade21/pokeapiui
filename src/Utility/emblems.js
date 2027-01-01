// Artwork for generations and regions. Only two of the games have a freely hosted
// logo (on Wikimedia Commons), so the rest are shown by their starter Pokémon.
const commons = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=480`;
const PLATINUM = commons('Pokemon_Platinum_Version_logo.png');
const XY = commons('PokemonXY_Logo.png');

const EMBLEMS = {
  generation: {
    'generation-i': { starters: [1, 4, 7], games: 'Red, Blue, Yellow' },
    'generation-ii': { starters: [152, 155, 158], games: 'Gold, Silver, Crystal' },
    'generation-iii': { starters: [252, 255, 258], games: 'Ruby, Sapphire, Emerald' },
    'generation-iv': { starters: [387, 390, 393], games: 'Diamond, Pearl, Platinum', logo: PLATINUM },
    'generation-v': { starters: [495, 498, 501], games: 'Black, White' },
    'generation-vi': { starters: [650, 653, 656], games: 'X, Y', logo: XY },
    'generation-vii': { starters: [722, 725, 728], games: 'Sun, Moon' },
    'generation-viii': { starters: [810, 813, 816], games: 'Sword, Shield' },
    'generation-ix': { starters: [906, 909, 912], games: 'Scarlet, Violet' },
  },
  region: {
    kanto: { starters: [1, 4, 7], games: 'Red, Blue, Yellow' },
    johto: { starters: [152, 155, 158], games: 'Gold, Silver, Crystal' },
    hoenn: { starters: [252, 255, 258], games: 'Ruby, Sapphire, Emerald' },
    sinnoh: { starters: [387, 390, 393], games: 'Diamond, Pearl, Platinum', logo: PLATINUM },
    unova: { starters: [495, 498, 501], games: 'Black, White' },
    kalos: { starters: [650, 653, 656], games: 'X, Y', logo: XY },
    alola: { starters: [722, 725, 728], games: 'Sun, Moon' },
    galar: { starters: [810, 813, 816], games: 'Sword, Shield' },
    hisui: { starters: [722, 155, 501], games: 'Legends: Arceus' },
    paldea: { starters: [906, 909, 912], games: 'Scarlet, Violet' },
    orre: { starters: [196, 197], games: 'Colosseum, XD' },
  },
};

export const emblemFor = (resource, name) => EMBLEMS[resource]?.[name];
export const hasEmblems = (resource) => resource in EMBLEMS;
export const emblemTitle = (name) => name.replace(/^generation-(.*)$/, (_, n) => `Generation ${n.toUpperCase()}`);
