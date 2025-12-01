import { Cache } from "./pokecache.js";
import { PokeInfo, PokemonEncounter, ShallowLocations, Location, Pokemon } from "./pokeinterface.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #pkcache: Cache;
  constructor() {
    this.#pkcache = new Cache(30 * 60 * 1000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    // implement this
    const URL = pageURL ? pageURL : PokeAPI.baseURL + "/location-area/";
    if (this.#pkcache.has(URL)) {
      return this.#pkcache.get(URL) as ShallowLocations;
    }
    const response = await fetch(URL);
    const locations: ShallowLocations = await response.json();
    this.#pkcache.add(URL, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    // implement this
    const URL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    if (this.#pkcache.has(URL)) {
      return this.#pkcache.get(URL) as Location;
    }
    const response = await fetch(URL);
    if (response.ok) {
      const location: Location = await response.json();
      this.#pkcache.add(URL, location);
      return location;
    } else {
      throw new Error(`Invalid response type - code: ${response.status} for ${locationName}`);
    }

  }

  async fetchLocationId(locationName: string): Promise<number> {
    try {
      return (await this.fetchLocation(locationName)).game_index;
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);

      } else {
        console.log(error);
      }
      return -1;
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const URL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    if (this.#pkcache.has(URL)) {
      return this.#pkcache.get(URL) as Pokemon;
    }
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`Invalid response type - code: ${response.status} for ${pokemonName}`);
    }
    const pokemon: Pokemon = await response.json();
    this.#pkcache.add(URL, pokemon);
    return pokemon;
  }

  async fetchPokemonsbyLocation(locationID: number): Promise<PokeInfo[]> {
    const pokemons: PokeInfo[] = [];

    if (locationID === -1) {
      throw new Error("Location ID must be a positive integer!");
    }
    const URL = `${PokeAPI.baseURL}/location-area/${locationID}`;
    if (this.#pkcache.has(URL)) {
      return this.#pkcache.get(URL) as PokeInfo[];
    }
    const response = await fetch(URL);
    const areaInfo = await response.json();
    areaInfo.pokemon_encounters?.forEach((pe: PokemonEncounter) => {
      pokemons.push(pe.pokemon);
    });
    this.#pkcache.add(URL, pokemons);
    return pokemons;
  }
}
