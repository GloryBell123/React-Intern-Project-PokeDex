import { useParams, useNavigate } from "react-router"
import { useState, useEffect } from "react";
import {getPokemonByNameOrId, getPokemonSpecies} from "../../services/Services.jsx";

export default function PokemonDetailViewModel () {
    const navigate = useNavigate();
    const {  nameOrId   } = useParams();

    const [detail, setDetail] = useState(null);
    const [species, setSpecies] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
      
      PokemonDetail();
    }, [nameOrId]);

    useEffect(() => {
        if (notFound) {
            console.log(error)
            navigate("/NotFound");
        }
    }, [notFound]);

    async function PokemonDetail() {
      try {
      setNotFound(false);
      setIsLoading(true);
      const data = await getPokemonByNameOrId(nameOrId);
      const speciesData = await getPokemonSpecies(data.species.url);

      setDetail(data);
      setSpecies(speciesData);
      console.log(speciesData); // *************************************************************
      } catch (error) {
      setError(error.message);
      setNotFound(true);
      } finally {
      setIsLoading(false);
      }
    }

    async function retryPokemonDetail() {
      PokemonDetail();
    }

    return {isLoading, detail, species, retryPokemonDetail}
}