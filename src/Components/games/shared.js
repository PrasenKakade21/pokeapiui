// Small helpers used by the games on /play.
export const readBest = (key) => {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
};

export const saveBest = (key, value) => {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Private browsing: the best score just lasts until the page closes.
  }
};

export const randomId = (size) => 1 + Math.floor(Math.random() * size);

export const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const TYPES = ['normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];
