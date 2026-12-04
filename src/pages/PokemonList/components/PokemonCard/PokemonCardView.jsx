import { Link } from "react-router";
import { typeColor } from "../../../../utils/Utils.jsx";

const PokemonCardView = ({ item, detail }) => {
  return (
    <div className="flex flex-col border-3 border-gray-300 rounded-lg p-2 hover:border-red-500 hover:border-2 bg-white">
      <div className="bg-[#efece7] flex items-center justify-center py-5 rounded-lg">
        <img
          src={detail.find((d) => d.name === item.name)?.sprites?.front_default}
          alt={item.name}
          className="w-24 h-24 md:w-30 md:h-30 lg:w-36 lg:h-36 rounded-full object-cover bg-white"
        />
      </div>

      <div className="text-[#5d6169] ml-3">
        #{String(detail.find((d) => d.name === item.name)?.id).padStart(3, "0")}
      </div>
      <div className="font-semibold text-[25px] capitalize ml-3">
        {item.name}
      </div>
      <div className="my-2 lg:ml-3 flex justify-center gap-1">
        {detail
          .find((d) => d.name === item.name)
          ?.types.map((t) => {
            const color = typeColor[t.type.name];
            return (
              <span
                key={t.type.name}
                className={`${color} rounded-full px-2 md:px-5 py-1 text-sm font-bold mr-2`}
              >
                {t.type.name}
              </span>
            );
          })}
      </div>
      <div className="flex justify-center mt-auto">
        <Link
          to={`/pokemon/${item.name}`}
          className="border-2 border-gray-300 hover:bg-gray-500 hover:text-white py-1 px-3 md:px-7 lg:px-8 xl:px-10 2xl:px-18 rounded-full cursor-pointer"
        >
          ดูรายละเอียด
        </Link>
      </div>
    </div>
  );
};

export default PokemonCardView;
