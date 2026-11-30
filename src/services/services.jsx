async function getPokemon(limit, offset) {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const response = await fetch(url);

  // fetch() does not reject on HTTP error statuses (like 404 or 500)
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json(); // Parse JSON body
  console.log(data);
  return data;
}

async function getDetail(detailURL) {
  const url = `https://pokeapi.co/api/v2/pokemon/${detailURL}`;
  const response = await fetch(url);

  // fetch() does not reject on HTTP error statuses (like 404 or 500)
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json(); // Parse JSON body
  console.log(data);
  return data;
}

export { getPokemon, getDetail };
