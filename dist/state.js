import { createInterface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";
export function initState() {
    const cmds = getCommands();
    const rlif = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    const state = {
        commands: cmds,
        rl: rlif,
        pokeapi: new PokeAPI(),
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/",
        prevLocationsURL: null,
        pokedex: {},
    };
    return state;
}
