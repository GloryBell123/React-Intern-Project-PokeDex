function pageCalc(count, limit, offset) {
  let totalPage = Math.ceil(count / limit);
  const page = Math.floor(offset / limit) + 1;

  let countStart = offset + 1;
  let countEnd = Math.min(offset + limit, count || 0);

  const showStart = String(countStart).padStart(3, "0");
  const showEnd = String(countEnd).padStart(3, "0");

  let last_offset = Math.max(0, (totalPage - 1) * limit);

  return { totalPage, page, showStart, showEnd, last_offset };
}

function checkResponse(response) {
  if (!response.ok) {
    throw new Error(`Error Status: ${response.status}`);
  }
  return response;
}

function getURL(apiUrl) {
  const url = new URL(apiUrl);
  const id = Number(url.searchParams.get("id"));
  const limit = Number(url.searchParams.get("limit"));
  const offset = Number(url.searchParams.get("offset"));
  return { id, limit, offset };
}

const typeColor = {
  grass: "bg-[#4d9a4f] text-white",
  fire: "bg-[#e0632a] text-white",
  water: "bg-[#3b7fd0] text-white",
  poison: "bg-[#9b59b6] text-white",
  electric: "bg-yellow-500 text-white",
  flying: "bg-[#7d92d8] text-white",
  bug: "bg-[#859a1b] text-white",
  ground: "bg-[#8b4513] text-white",
  normal: "bg-[#8e8d80] text-white",
  fairy: "bg-[#ee99ee] text-white",
  fighting: "bg-[#bb5544] text-white",
  psychic: "bg-[#ff5599] text-white",
  rock: "bg-[#bbaa66] text-white",
  ghost: "bg-[#6666bb] text-white",
  dragon: "bg-[#7766ee] text-white",
  steel: "bg-[#aaaabb] text-white",
  ice: "bg-[#66ccff] text-white",
  dark: "bg-[#775544] text-white",
};

export { pageCalc, checkResponse, getURL, typeColor };
