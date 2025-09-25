import csv
import json

# Input CSV file
csv_file = 'pokemon.csv'
# Output JSON file
json_file = 'pokemonIndex.json'

pokemon_list = []

# Open the CSV file
with open(csv_file, encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        pokemon = {
            "name": row['identifier'],
            "url": f"https://pokeapi.co/api/v2/pokemon/{row['id']}/"
        }
        pokemon_list.append(pokemon)

# Write the list to a JSON file
with open(json_file, 'w', encoding='utf-8') as f:
    json.dump(pokemon_list, f, indent=2)

print(f"Successfully written {len(pokemon_list)} Pokémon to '{json_file}'.")
