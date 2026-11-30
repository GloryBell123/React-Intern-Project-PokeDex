import { useParams } from "react-router"

export default function PokemonDetailView () {
    const {  nameOrId   } = useParams();
    return ( nameOrId )
}