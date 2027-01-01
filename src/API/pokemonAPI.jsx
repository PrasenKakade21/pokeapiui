// API Service
const pokemonAPI = {
  async fetchInitialPokemon(limit = 20) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  },

  async fetchPokemonDetails(nameOrId) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${String(nameOrId).toLowerCase()}`);
    if (!response.ok) throw new Error(`Pokémon "${nameOrId}" not found.`);
    return response.json();
  },

  // NEW: Fetches where a specific Pokémon can be encountered.
  async fetchPokemonLocations(nameOrId) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${String(nameOrId).toLowerCase()}/encounters`);
    if (!response.ok) throw new Error(`Encounter data for Pokémon "${nameOrId}" not found.`);
    return response.json();
  },

  async fetchTypes() {
    const response = await fetch('https://pokeapi.co/api/v2/type');
    if (!response.ok) throw new Error(`Failed to fetch types`);
    return response.json();
  },

  async fetchAbilities(limit = 400) { // Increased limit for more comprehensive list
    const response = await fetch(`https://pokeapi.co/api/v2/ability?limit=${limit}`);
    if (!response.ok) throw new Error(`Failed to fetch abilities`);
    return response.json();
  },

  async fetchPokemonByType(type) {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${type.toLowerCase()}`);
    if (!response.ok) throw new Error(`Type "${type}" not found.`);
    const data = await response.json();
    return data.pokemon.map(p => p.pokemon);
  },
  
  async fetchTypeDetails(type) {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${type.toLowerCase()}`);
    if (!response.ok) throw new Error(`Type "${type}" not found.`);
    return response.json();
  },

  async fetchPokemonByAbility(ability) {
    const response = await fetch(`https://pokeapi.co/api/v2/ability/${ability.toLowerCase()}`);
    if (!response.ok) throw new Error(`Ability "${ability}" not found.`);
    const data = await response.json();
    return data.pokemon.map(p => p.pokemon);
  },

  async fetchAbilityDetails(ability) {
    const response = await fetch(`https://pokeapi.co/api/v2/ability/${ability.toLowerCase()}`);
    if (!response.ok) throw new Error(`Ability "${ability}" not found.`);
    return response.json();
  },

  async fetchMoveDetails(move) {
    const response = await fetch(`https://pokeapi.co/api/v2/move/${move.toLowerCase()}`);
    if (!response.ok) throw new Error(`Move "${move}" not found.`);
    return response.json();
  },
  
  async fetchItemDetails(item) {
    const response = await fetch(`https://pokeapi.co/api/v2/item/${item.toLowerCase()}`);
    if (!response.ok) throw new Error(`Item "${item}" not found.`);
    return response.json();
  },

  async fetchCharacteristicDetails(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/characteristic/${id}`);
    if (!response.ok) throw new Error(`Characteristic "${id}" not found.`);
    return response.json();
  },
  // Add these functions to your pokemonAPI.js object

async fetchItemCategories() {
    const response = await fetch(`https://pokeapi.co/api/v2/item-category/?limit=50`);
    if (!response.ok) throw new Error(`Failed to fetch item categories.`);
    return response.json();
},

async fetchItemsByCategory(categoryName) {
    // PokeAPI has no "berries" item category, so build that list from the berry endpoint
    if (categoryName === 'berries') {
        const berries = await fetch('https://pokeapi.co/api/v2/berry/?limit=100');
        if (!berries.ok) throw new Error('Failed to fetch berries.');
        const { results } = await berries.json();
        return results.map(b => ({ name: `${b.name}-berry` }));
    }
    const response = await fetch(`https://pokeapi.co/api/v2/item-category/${categoryName}/`);
    if (!response.ok) throw new Error(`Failed to fetch items for category: ${categoryName}.`);
    const data = await response.json();
    return data.items;
},

async fetchAllItems(url = 'https://pokeapi.co/api/v2/item/?limit=40') {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch items.`);
    return response.json();
},
// Add these to your pokemonAPI.js object

async fetchBerryDetails(id) {
    const response = await fetch(`https://pokeapi.co/api/v2/berry/${id}/`);
    if (!response.ok) throw new Error(`Failed to fetch details for berry: ${id}.`);
    return response.json();
},

async fetchMachineDetails(id) {
    // The machine endpoint uses a numeric ID, not the item name
    const response = await fetch(`https://pokeapi.co/api/v2/machine/${id}/`);
    if (!response.ok) throw new Error(`Failed to fetch details for machine: ${id}.`);
    return response.json();
},
};

export default pokemonAPI;