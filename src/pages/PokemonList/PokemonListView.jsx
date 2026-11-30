import PokemonListViewModel from "./PokemonListViewModel.js";
import PaginationHeaderView from "../../components/Pagination/PaginationHeader/PaginationHeaderView.jsx";
import PaginationFooterView from "../../components/Pagination/PaginationFooter/PaginationFooterView.jsx";

export default function PokemonListView() {
  const {count, next, nextButton, previous, previousButton, pokemon, isLoading, error, limit, setLimit, offset, setOffset } = PokemonListViewModel();  // pokemon มีแค่ url ไว้ fetch ต่อ เพื่อดึงข้อมูลรายละเอียด + รูปของ pokemon

  if (error) {
    console.log(error);
  }

  return (
    <div>
      {isLoading ? (
        <p>กำลังโหลด...</p>
      ) : (
        <div>
          <div className="mb-5">  {/* Header */}
            <PaginationHeaderView
            count={count}
            limit={limit} setLimit={setLimit}
            offset={offset} setOffset={setOffset} />
          </div>
          <div className="grid grid-cols-5 gap-4 border">           {/* กล่องด้านนอก (Main Container) */}
          {pokemon.map((item) => (
            <div key={item.name} className="border rounded-lg p-2"> {/* กล่องด้านใน */}
              <div className="">
                {item.name}
              </div>
            </div>
          ))}
          </div>
          <div className="mt-5">  {/* Bottom */}
            <PaginationFooterView 
            count={count}
            limit={limit}
            offset={offset} setOffset={setOffset}
            next={next} nextButton={nextButton}
            previous={previous} previousButton={previousButton}
            isLoading={isLoading} />
          </div>
        </div>
      )}
    </div>
  );
}
