import { assert } from "console";
import { State } from "./state.js";
import { Pokemon } from "./pokeinterface.js";

export async function commandCatch(state: State, pokemonName: string): Promise<void> {
    try {
        const { pokeapi, pokedex } = state;
        const pokemon:Pokemon = await pokeapi.fetchPokemon(pokemonName);
        console.log(`Throwing a Pokeball at ${pokemonName}...`);

        if (catchPokemon(pokemon.base_experience)) {
            console.log(`${pokemonName} was caught!`);
            pokedex[pokemonName] = pokemon;
        } else {
            console.log(`${pokemonName} escaped!`);
        }
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        } else {
            console.log(error);
        }
    }
}

function catchPokemon(exp:number):boolean {
    assert(exp > 0);
    const denom = Math.log10(exp);
    return Math.random() > 1/denom;
}