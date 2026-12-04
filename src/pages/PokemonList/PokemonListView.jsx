import PokemonListViewModel from "./PokemonListViewModel.js";
import PaginationHeaderView from "../../components/Pagination/PaginationHeader/PaginationHeaderView.jsx";
import PaginationFooterView from "../../components/Pagination/PaginationFooter/PaginationFooterView.jsx";
import PokemonCardView from "./components/PokemonCard/PokemonCardView.jsx";
import IsLoading from "../../components/IsLoading/IsLoading.jsx";
import NotFound from "../NotFound/NotFound.jsx";

export default function PokemonListView() {
  const {
    count,
    next,
    nextButton,
    previous,
    previousButton,
    pokemon,
    detail,
    isLoading,
    error,
    limit,
    setLimit,
    offset,
    setOffset,
    typeColor,
  } = PokemonListViewModel(); // pokemon มีแค่ url ไว้ fetch ต่อ เพื่อดึงข้อมูลรายละเอียด + รูปของ pokemon

  console.log(error);
  return (
    <div>
      {isLoading ? (
        <IsLoading />
      ) : (
        <div>
          <div className="mb-5">
            {" "}
            {/* Header */}
            <PaginationHeaderView
              count={count}
              limit={limit}
              setLimit={setLimit}
              offset={offset}
              setOffset={setOffset}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {" "}
            {/* กล่องด้านนอก (Main Container) */}
            {error && !pokemon && <NotFound />}
            {pokemon?.length > 0 &&
              pokemon?.map((item) => (
                <PokemonCardView
                  key={item.name}
                  item={item}
                  detail={detail}
                  typeColor={typeColor}
                />
              ))}
          </div>
          <div className="mt-5">
            {" "}
            {/* Bottom */}
            <PaginationFooterView
              count={count}
              limit={limit}
              offset={offset}
              setOffset={setOffset}
              next={next}
              nextButton={nextButton}
              previous={previous}
              previousButton={previousButton}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}
    </div>
  );
}
