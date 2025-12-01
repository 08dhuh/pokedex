
import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapb } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { State } from "./state.js";

export function startREPL(state: State) {
    const { rl } = state;
    rl.prompt();
    rl.on("line", async (input) => {
        try {
            const words = cleanInput(input);
            if (words.length > 0) {
                const command = words[0];
                switch (command) {
                    case "exit":
                        await commandExit(state);
                        break;

                    case "help":
                        await commandHelp(state);
                        break;
                    case "map":
                        await commandMap(state);
                        break;
                    case "mapb":
                        await commandMapb(state);
                        break;
                    case "explore":
                        if (words.length < 2) {
                            console.log("Please provide a location name!");
                            break;
                        }
                        await commandExplore(state, words[1]);
                        break;
                    case "catch":
                        if (words.length < 2) {
                            console.log("Please provide a pokemon name!");
                            break;
                        }
                        await commandCatch(state, words[1]);
                        break;
                    case "inspect":
                        if (words.length < 2) {
                            console.log("Please provide a pokemon name!");
                            break;
                        }
                        await commandInspect(state, words[1]);
                        break;
                    case "pokedex":
                        await commandPokedex(state);
                        break;

                    default:
                        console.log(`Unknown command: ${command}`);
                        await commandHelp(state);
                        break;
                }

            }

        } catch (error) {
            console.log(error);
        }
        rl.prompt();
    });


}



export function cleanInput(input: string): string[] {
    // logic goes here
    return input.trim().toLowerCase().split(" ");
}
