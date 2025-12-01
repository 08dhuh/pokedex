import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI } from "./pokeapi.js";
import { Pokemon } from "./pokeinterface.js";


export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type PokeDex = Record<string, Pokemon>;

export type State = {
    commands: Record<string, CLICommand>,
    rl: Interface,
    pokeapi: PokeAPI,
    nextLocationsURL: string | null,
    prevLocationsURL: string | null,
    pokedex:PokeDex;
};

export function initState():State {
    const cmds = getCommands();
    const rlif = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    const state:State = {
        commands: cmds,
        rl: rlif,
        pokeapi: new PokeAPI(),
        nextLocationsURL: "https://pokeapi.co/api/v2/location-area/",
        prevLocationsURL: null,
        pokedex: {},
    }
    return state;
}

