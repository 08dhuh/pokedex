import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #pkcache;
    constructor() {
        this.#pkcache = new Cache(30 * 60 * 1000);
    }
    async fetchLocations(pageURL) {
        // implement this
        const URL = pageURL ? pageURL : PokeAPI.baseURL + "/location-area/";
        if (this.#pkcache.has(URL)) {
            return this.#pkcache.get(URL);
        }
        const response = await fetch(URL);
        const locations = await response.json();
        this.#pkcache.add(URL, locations);
        return locations;
    }
    async fetchLocation(locationName) {
        // implement this
        const URL = `${PokeAPI.baseURL}/location-area/${locationName}`;
        if (this.#pkcache.has(URL)) {
            return this.#pkcache.get(URL);
        }
        const response = await fetch(URL);
        if (response.ok) {
            const location = await response.json();
            this.#pkcache.add(URL, location);
            return location;
        }
        else {
            throw new Error(`Invalid response type - code: ${response.status} for ${locationName}`);
        }
    }
    async fetchLocationId(locationName) {
        try {
            return (await this.fetchLocation(locationName)).game_index;
        }
        catch (error) {
            if (error instanceof Error) {
                console.log(error.message);
            }
            else {
                console.log(error);
            }
            return -1;
        }
    }
    async fetchPokemon(pokemonName) {
        const URL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        if (this.#pkcache.has(URL)) {
            return this.#pkcache.get(URL);
        }
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`Invalid response type - code: ${response.status} for ${pokemonName}`);
        }
        const pokemon = await response.json();
        this.#pkcache.add(URL, pokemon);
        return pokemon;
    }
    async fetchPokemonsbyLocation(locationID) {
        const pokemons = [];
        if (locationID === -1) {
            throw new Error("Location ID must be a positive integer!");
        }
        const URL = `${PokeAPI.baseURL}/location-area/${locationID}`;
        if (this.#pkcache.has(URL)) {
            return this.#pkcache.get(URL);
        }
        const response = await fetch(URL);
        const areaInfo = await response.json();
        areaInfo.pokemon_encounters?.forEach((pe) => {
            pokemons.push(pe.pokemon);
        });
        this.#pkcache.add(URL, pokemons);
        return pokemons;
    }
}
