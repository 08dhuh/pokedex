export async function commandExplore(state, location) {
    const { pokeapi } = state;
    const locationID = await pokeapi.fetchLocationId(location);
    if (locationID === -1) {
        console.log("Please input valid location name");
        return;
    }
    const pokemons = await pokeapi.fetchPokemonsbyLocation(locationID);
    console.log(`Exploring ${location}...`);
    if (pokemons.length === 0) {
        console.log("There aren't any pokemons in this area...");
        return;
    }
    console.log("Found Pokemon:");
    pokemons.forEach((pokemon) => {
        console.log(" - " + pokemon.name);
    });
}
;
