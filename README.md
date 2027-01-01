# Pokédex Network

A Pokédex and mini-game arcade built on [PokéAPI](https://pokeapi.co), set in a light Pokémon-style world.

**Live demo:** https://pokedex-network.pages.dev

![Home page with the search bar, type and ability filters and the Pokémon grid](docs/screenshots/home.png)

## What's inside

- **Pokédex:** live search, type and ability filters, stats, moves, sprites, cries, evolution chains and alternate forms.
- **Items, moves and contests:** dedicated pages for each, including berries and TMs.
- **Data Explorer:** browse the rest of PokéAPI, from regions and generations to natures and encounter methods.
- **Languages:** switch the names, descriptions and interface between 14 options.
- **Games:** seven quick games, each fitting on one screen.
- **Extras:** a throwable Poké Ball on the home page, a pixel-art cursor and layouts for phone and desktop.

| Pokémon page | Item Bag |
| --- | --- |
| ![Charizard's stats page](docs/screenshots/pokemon.png) | ![Item Bag with a grid of Poké Balls](docs/screenshots/items.png) |

## Games

![Menu of the seven games](docs/screenshots/play.png)

| Game | Address | How to play |
| --- | --- | --- |
| Who's that Pokémon? | `/play/whos-that-pokemon` | Name the Pokémon from its silhouette |
| Type battle | `/play/type-battle` | Pick the super effective attack type |
| Memory match | `/play/memory-match` | Find all eight pairs |
| Guess the cry | `/play/guess-the-cry` | Listen and pick who made the sound |
| Higher or lower | `/play/higher-or-lower` | Pick the heavier, taller or stronger of two |
| Pokédex riddle | `/play/pokedex-riddle` | Work out who an entry describes |
| Move master | `/play/move-master` | Guess a move's type or compare power |

Correct answers are worth 100 points and you have three lives. Memory match scores by how few turns you take. Best scores are saved in your browser.

| Who's that Pokémon? | Higher or lower |
| --- | --- |
| ![A silhouette with four name choices](docs/screenshots/whos-that-pokemon.png) | ![Two Pokémon cards to choose between](docs/screenshots/higher-or-lower.png) |

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer. There are no API keys or environment variables.

```bash
git clone https://github.com/PrasenKakade21/pokeapiui.git
cd pokeapiui
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and deploy to Cloudflare Pages |

## Deploying

The site is static and set up for Cloudflare Pages in `wrangler.jsonc`. Log in once with `npx wrangler login`, then run `npm run deploy`. To deploy your own copy, change the project name in `wrangler.jsonc` first.

`public/_redirects` lists the app's routes so that they load directly, while unknown addresses return the 404 page. Add any new route there.

## Project layout

```
src/
  API/          PokéAPI requests and caching
  Components/   Shared UI; games/ and explore/ hold those features
  Pages/        One file per route
  i18n/         Languages and translated interface text
public/         Favicon, 404 page and redirects
```

To add a game, create it in `src/Components/games/`, list it in `list.js` and add its address to `public/_redirects`.

## Built with

React 19, React Router, Tailwind CSS 4, Vite and Lucide icons.

## Credits

Data, artwork and cries come from [PokéAPI](https://pokeapi.co). This is a fan project and is not affiliated with Nintendo, Game Freak or The Pokémon Company. Pokémon names and artwork belong to their owners.
