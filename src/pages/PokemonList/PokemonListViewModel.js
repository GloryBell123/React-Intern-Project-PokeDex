import { useState, useEffect } from "react";
import {getPokemon, getPokemonDetail} from "../../services/Services.jsx";
import { getURL } from "../../utils/Utils.jsx";

export default function PokemonListViewModel() {
  const [pokemon, setPokemon] = useState([]);
  const [detail, setDetail] = useState([]);
  const [count, setCount] = useState();
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [limit, setLimit] = useState(20);
  const [offset, setOffset] = useState(0);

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
  
  useEffect(() => {
    async function getPokemonData() {
      try {
      setIsLoading(true);
      const data = await getPokemon(limit, offset); // limit, offset

      setCount(data.count);
      setNext(data.next);
      setPrevious(data.previous);
      setPokemon(data.results);

      const detail = await Promise.all(data.results.map((item) => getPokemonDetail(item.url)));
      setDetail(detail);
      console.log(detail);


      setIsLoading(false);
      } catch (error) {
      setError(error.message);
      }
    }

      getPokemonData();
    }, [limit, offset]);

  const nextButton = () => {
    if (!next) return; // !next = null (หน้าท้าย)
    const { offset } = getURL(next);
    setOffset(offset);
    console.log(pokemon.map((item) => item.url));
  };

  const previousButton = () => {
    if (!previous) return; // !previous = null (หน้าแรก)
    const { offset } = getURL(previous);
    setOffset(offset);
  }


  return (
    {count, pokemon, detail, isLoading, error, limit, setLimit, offset, setOffset, nextButton, next, previousButton, previous, typeColor}
  );
}