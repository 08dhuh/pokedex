import { assert } from "console";
export async function commandCatch(state, pokemonName) {
    try {
        const { pokeapi, pokedex } = state;
        const pokemon = await pokeapi.fetchPokemon(pokemonName);
        console.log(`Throwing a Pokeball at ${pokemonName}...`);
        if (catchPokemon(pokemon.base_experience)) {
            console.log(`${pokemonName} was caught!`);
            pokedex[pokemonName] = pokemon;
        }
        else {
            console.log(`${pokemonName} escaped!`);
        }
    }
    catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        }
        else {
            console.log(error);
        }
    }
}
function catchPokemon(exp) {
    assert(exp > 0);
    const denom = Math.log10(exp);
    return Math.random() > 1 / denom;
}
