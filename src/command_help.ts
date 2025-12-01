import { State } from "./state.js";



export async function commandHelp(state:State): Promise<void> {
    const commands = state.commands;
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    for (const command of Object.values(commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
};