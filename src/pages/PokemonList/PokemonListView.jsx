import PokemonListViewModel from "./PokemonListViewModel.js";
import PaginationHeaderView from "../../components/Pagination/PaginationHeader/PaginationHeaderView.jsx";
import PaginationFooterView from "../../components/Pagination/PaginationFooter/PaginationFooterView.jsx";

export default function PokemonListView() {
  const {count, next, nextButton, previous, previousButton, pokemon, detail, isLoading, error, limit, setLimit, offset, setOffset, typeColor } = PokemonListViewModel();  // pokemon มีแค่ url ไว้ fetch ต่อ เพื่อดึงข้อมูลรายละเอียด + รูปของ pokemon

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
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">     {/* กล่องด้านนอก (Main Container) */}
          {pokemon.map((item) => (
            <div key={item.name} className="border rounded-lg p-2 hover:border-red-500 hover:border-2"> {/* กล่องด้านใน */}
              <img src={detail.find((d) => d.name === item.name)?.sprites?.front_default} alt={item.name} className="w-full h-auto" />
              <div className="text-[#5d6169]">
                #{String(detail.find((d) => d.name === item.name)?.id).padStart(3, '0')}
              </div>
              <div className="font-semibold text-lg capitalize">
                {item.name}
              </div>
              <div>
                {detail.find((d) => d.name === item.name)?.types.map((t) => { const color = typeColor[t.type.name]
                  return (
                    <span key={t.type.name} className={`${color} rounded-full px-5 py-1 text-sm font-bold mr-2 mb-2`}>
                      {t.type.name}
                    </span>
                  );
                })}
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
