import { useState, useEffect } from "react";
import {getPokemon} from "../../services/services.jsx";

export default function PokemonListViewModel() {
  const [pokemon, setPokemon] = useState([]);
  const [count, setCount] = useState();
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [limit, setLimit] = useState(20);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    async function getPokemonData() {
      try {
      setIsLoading(true);
      const data = await getPokemon(limit, offset); // limit, offset

      setCount(data.count);
      setNext(data.next);
      setPrevious(data.previous);
      setPokemon(data.results);
      setIsLoading(false);
      console.log("Render จาก ViewModel :", data);
      } catch (error) {
      setError(error.message);
      }
    }

      getPokemonData();
    }, [limit, offset]);

  const nextButton = () => {
    if (!next) return; // !next = null (หน้าท้าย)
    const url = new URL(next);
    const offset = Number(url.searchParams.get("offset"));
    setOffset(offset);
  };

  const previousButton = () => {
    if (!previous) return; // !previous = null (หน้าแรก)
    const url = new URL(previous);
    const offset = Number(url.searchParams.get("offset"));
    setOffset(offset);
  }

  return (
    {count, pokemon, isLoading, error, limit, setLimit, offset, setOffset, nextButton, next, previousButton, previous}
  );
}