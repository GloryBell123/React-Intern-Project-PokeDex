import { useParams } from "react-router"
import { useState, useEffect } from "react";
import {getPokemonByNameOrId, getPokemonSpecies} from "../../services/Services.jsx";

export default function PokemonDetailViewModel () {
    const {  nameOrId   } = useParams();

    const [detail, setDetail] = useState(null);
    const [species, setSpecies] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
      async function PokemonDetail() {
      try {
      setIsLoading(true);
      const data = await getPokemonByNameOrId(nameOrId);
      const speciesData = await getPokemonSpecies(data.species.url);

      setDetail(data);
      setSpecies(speciesData);
      console.log(speciesData); // *************************************************************
      } catch (error) {
      setError(error.message);
      } finally {
      setIsLoading(false);
      }
    }
      
      PokemonDetail();
    }, [nameOrId]);

    return {isLoading, detail, species, error}
}