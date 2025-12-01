export async function commandPokedex(state) {
    try {
        const { pokedex } = state;
        console.log("Your Pokedex:");
        for (const name of Object.keys(pokedex)) {
            console.log(`- ${name}`);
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
