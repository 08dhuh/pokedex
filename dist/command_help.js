export async function commandHelp(state) {
    const commands = state.commands;
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    for (const command of Object.values(commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
}
;
