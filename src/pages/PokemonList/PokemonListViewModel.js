import { useState, useEffect } from "react";
import { getPokemon, getPokemonDetail } from "../../services/Services.jsx";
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

  useEffect(() => {
    async function getPokemonData() {
      try {
        setIsLoading(true);
        const data = await getPokemon(limit, offset); // limit, offset

        setCount(data.count);
        setNext(data.next);
        setPrevious(data.previous);
        setPokemon(data.results);

        const detail = await Promise.all(
          data.results.map((item) => getPokemonDetail(item.url)),
        );
        setDetail(detail);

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
  };

  const previousButton = () => {
    if (!previous) return; // !previous = null (หน้าแรก)
    const { offset } = getURL(previous);
    setOffset(offset);
  };

  return {
    count,
    pokemon,
    detail,
    isLoading,
    error,
    limit,
    setLimit,
    offset,
    setOffset,
    nextButton,
    next,
    previousButton,
    previous,
  };
}
