import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands() {
    return {
        exit: {
            name: "exit",
            description: "Exit the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the names of next 20 location areas in the world.",
            callback: commandMap
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of previous 20 location areas in the world.",
            callback: commandMapb
        },
        explore: {
            name: "explore",
            description: "Explore and find out which pokemons live in the area",
            callback: commandExplore
        },
        catch: {
            name: "catch",
            description: "Catch a pokemon",
            callback: commandCatch
        },
        inspect: {
            name: "inspect",
            description: "Inspect a pokemon in your pokedex",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "Display your current pokedex",
            callback: commandPokedex
        }
        // can add more commands here
    };
}
