import PokemonListViewModel from "./PokemonListViewModel.js";

export default function PokemonListView() {
  const { pokemon, isLoading, error } = PokemonListViewModel();  // pokemon มีแค่ url ไว้ fetch ต่อ เพื่อดึงข้อมูลรายละเอียด + รูปของ pokemon

  if (error) {
    console.log(error);
  }

  return (
    <div>
      {isLoading ? (
        <p>กำลังโหลด...</p>
      ) : (
        <div>
          {pokemon.map((item) => (
            <div key={item.name}> {item.name} </div>
          ))}
        </div>
      )}
    </div>
  );
}
