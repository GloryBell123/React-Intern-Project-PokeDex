import PokemonDetailViewModel from "./PokemonDetailViewModel.js";
import { Link } from "react-router";
import { typeColor } from "../../utils/Utils.jsx";
import IsLoading from "../../components/IsLoading/IsLoading.jsx";
import NotFound from "../NotFound/NotFound.jsx";

export default function PokemonDetailView() {
  const { isLoading, detail, species, error } = PokemonDetailViewModel();

  return (
    //   ใส่ ? เสมอ กัน error {detail?.name}
    <div>
      {isLoading ? (
        <IsLoading />
      ) : (
        <div>
          {/* Header Link */}
          <div className="text-[#b31d4b] mb-2 md:mb-4">
            <Link
              to="/"
              className="text-[#b31d4b] hover:text-[#5d6169] text-[20px] font-bold"
            >
              ⭠ กลับไปหน้ารายการ
            </Link>
          </div>

          {error && !detail && <NotFound />}

          {detail && (
            <div className="border-3 border-gray-300 rounded-lg flex flex-col md:flex-row bg-white p-7 md:gap-10">
              {/* บน md:ซ้าย */}
              <div className="bg-[#efece7] flex items-center justify-center py-3 md:py-10 md:px-5 lg:py-15 lg:px-10 rounded-lg">
                <img
                  src={detail?.sprites?.front_default}
                  alt={detail?.name}
                  className="w-20 h-20 md:w-30 md:h-30 lg:w-40 lg:h-40 rounded-full object-cover bg-white"
                />
              </div>

              {/* ล่าง md:ขวา */}
              <div className="flex-1 flex-col">
                <div className="mb-1 text-[40px] font-bold capitalize">
                  {detail?.name}
                </div>
                <div className="mb-2 text-[#5d6169] text-[20px]">
                  {
                    species?.genera?.find((g) => g.language.name === "en")
                      ?.genus
                  }
                </div>
                <div className="mb-4">
                  {detail?.types.map((t) => {
                    const color = typeColor[t.type.name];
                    return (
                      <span
                        key={t.type.name}
                        className={`${color} rounded-full px-2 md:px-5 py-1 text-sm font-bold mr-2 text-[15px]`}
                      >
                        {t.type.name}
                      </span>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 md:flex md:flex-row gap-4 justify-between">
                  <div className="mb-1 bg-[#efece7] py-3 pl-4 md:pl-6 flex-2 rounded-2xl text-[#5d6169] text-[16px] md:text-[18px]">
                    ส่วนสูง
                    <div className="font-bold text-[18px] lg:text-[25px] text-black">
                      {(detail?.height / 10).toFixed(1)} ม.
                    </div>
                  </div>
                  <div className="mb-1 bg-[#efece7] py-3 pl-4 md:pl-6 flex-2 rounded-2xl text-[#5d6169] text-[16px] md:text-[18px]">
                    น้ำหนัก
                    <div className="font-bold text-[18px] lg:text-[25px] text-black">
                      {(detail?.weight / 10).toFixed(1)} กก.
                    </div>
                  </div>
                  <div className="mb-1 bg-[#efece7] py-3 pl-4 md:pl-6 flex-3 rounded-2xl text-[#5d6169] text-[16px] md:text-[18px]">
                    ความสามารถ
                    <div className="font-bold text-[18px] lg:text-[25px] text-black">
                      {detail?.abilities?.find((a) => a.is_hidden === false)
                        ?.ability.name || "ไม่มี"}
                    </div>
                  </div>
                  <div className="mb-1 bg-[#efece7] py-3 pl-4 md:pl-6 flex-3 rounded-2xl text-[#5d6169] text-[16px] md:text-[18px]">
                    ความสามารถซ่อน
                    <div className="font-bold text-[18px] lg:text-[25px] text-black">
                      {detail?.abilities?.find((a) => a.is_hidden === true)
                        ?.ability.name || "ไม่มี"}
                    </div>
                  </div>
                </div>
                <div className="text-[25px] font-bold my-3">
                  {" "}
                  ค่าพลังพื้นฐาน
                  <div className="mt-3">
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        HP
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "hp")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find((s) => s.stat.name === "hp")
                            ?.base_stat
                        }
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        Attack
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "attack")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find((s) => s.stat.name === "attack")
                            ?.base_stat
                        }
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        Defense
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "defense")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find((s) => s.stat.name === "defense")
                            ?.base_stat
                        }
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        Sp. Atk
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "special-attack")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find(
                            (s) => s.stat.name === "special-attack",
                          )?.base_stat
                        }
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        Sp. Def
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "special-defense")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find(
                            (s) => s.stat.name === "special-defense",
                          )?.base_stat
                        }
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-3">
                      <div className="text-[#5d6169] font-semibold text-[20px] w-50">
                        Speed
                      </div>
                      <div className="w-full overflow-hidden h-4 bg-[#efece7] rounded-full">
                        <div
                          className={"h-full bg-[#d7262e] rounded-full"}
                          style={{
                            width: `${(detail?.stats?.find((s) => s.stat.name === "speed")?.base_stat / 255) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <div className="text-black font-semibold text-[20px] w-25 text-right">
                        {
                          detail?.stats?.find((s) => s.stat.name === "speed")
                            ?.base_stat
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
