import { State } from "./state.js";


export async function commandMap(state: State): Promise<void> {

    const { pokeapi, nextLocationsURL } = state;
    if (nextLocationsURL === null) {
        console.log("You're on the last page");
        return
    }
    const shallowLocations = await pokeapi.fetchLocations(nextLocationsURL);
    state.prevLocationsURL = shallowLocations.previous;
    state.nextLocationsURL = shallowLocations.next;
    shallowLocations.results.forEach(area => {
        console.log(area.name);
    });
}

export async function commandMapb(state: State): Promise<void> {
    const { pokeapi, prevLocationsURL } = state;
    if (prevLocationsURL === null) {
        console.log("You're on the first page");
        return
    }
    const shallowLocations = await pokeapi.fetchLocations(prevLocationsURL);
    state.prevLocationsURL = shallowLocations.previous;
    state.nextLocationsURL = shallowLocations.next;
    shallowLocations.results.forEach(area => {
        console.log(area.name);
    });
}