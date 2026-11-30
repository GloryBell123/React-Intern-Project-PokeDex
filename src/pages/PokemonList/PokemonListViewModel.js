import { useState, useEffect } from "react";
import {getPokemon} from "../../services/services.jsx";

export default function PokemonListViewModel() {
  const [pokemon, setPokemon] = useState([]);
  const [isLoading, setIsLoading] = useState();
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      async function getPokemonData() {
        setIsLoading(true);
        const data = await getPokemon(20, 0); // limit, offset

        setPokemon(data.results);
        setIsLoading(false);
        
      }

      getPokemonData();
    } catch (error) {
      setError(error.message);
    }
    }, []); // ทำงานครั้งเดียวเมื่อ render ครั้งแรก

  return (
    {pokemon, isLoading, error}
  );
}