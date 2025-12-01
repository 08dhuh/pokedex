export async function commandInspect(state, pokemonName) {
    try {
        const { pokedex } = state;
        if (pokemonName in pokedex) {
            const pokemon = pokedex[pokemonName];
            console.log(`Name: ${pokemon.name}`);
            console.log(`Height: ${pokemon.height}`);
            console.log(`Weight: ${pokemon.weight}`);
            console.log("Stats:");
        }
        else {
            console.log(`You have not caught that pokemon...`);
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
