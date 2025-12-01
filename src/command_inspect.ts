import { State } from "./state.js";
import { Pokemon } from "./pokeinterface.js";

export async function commandInspect(state: State, pokemonName: string): Promise<void> {
    try {
        const { pokedex } = state;

        if (pokemonName in pokedex) {
            const pokemon:Pokemon = pokedex[pokemonName];
            console.log(`Name: ${pokemon.name}`);
            console.log(`Height: ${pokemon.height}`);
            console.log(`Weight: ${pokemon.weight}`);
            console.log("Stats:");
            console.log("You can find out more details about "+pokemonName+" on the Internet...");

        } else {
            console.log(`You have not caught that pokemon...`);
        }
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        } else {
            console.log(error);
        }
    }
}
