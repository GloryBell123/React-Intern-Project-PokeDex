import { checkResponse } from '../utils/Utils';

async function getPokemon(limit, offset) {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const response = await fetch(url);

  await checkResponse(response);

  const data = await response.json(); // Parse JSON body
  return data;
}

async function getPokemonDetail(url) {
  const response = await fetch(url);

  await checkResponse(response);
  
  const data = await response.json();
  return data;
}

async function getPokemonByNameOrId(nameOrId) {
  const url = `https://pokeapi.co/api/v2/pokemon/${nameOrId}`;
  const response = await fetch(url);

  await checkResponse(response);

  const data = await response.json();
  return data;
}

async function getPokemonSpecies(url) {
  const response = await fetch(url);

  await checkResponse(response);
  
  const data = await response.json();
  return data;
}

export { getPokemon, getPokemonDetail, getPokemonByNameOrId, getPokemonSpecies };
