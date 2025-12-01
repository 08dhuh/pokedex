
import { PokeInfo } from "./pokeinterface.js";
import { State } from "./state.js";

export async function commandExplore(state:State, location:string): Promise<void> {
    const {pokeapi} = state;
    const locationID = await pokeapi.fetchLocationId(location);
    if (locationID === -1) {
        console.log("Please input valid location name");
        return;
    }
    const pokemons:PokeInfo[] = await pokeapi.fetchPokemonsbyLocation(locationID);
    console.log(`Exploring ${location}...`);
    if (pokemons.length === 0) {
        console.log("There aren't any pokemons in this area...");
        return;
    }
    console.log("Found Pokemon:")
    pokemons.forEach((pokemon:PokeInfo) => {
        console.log(" - " +pokemon.name);
    })


} ;