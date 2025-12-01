import { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
    try {
        const { pokedex } = state;
        console.log("Your Pokedex:");
        for (const name of Object.keys(pokedex)) {
            console.log(`- ${name}`);
        }
    } catch (error) {
        if (error instanceof Error) {
            console.log(error.message);
        } else {
            console.log(error);
        }
    }
}
