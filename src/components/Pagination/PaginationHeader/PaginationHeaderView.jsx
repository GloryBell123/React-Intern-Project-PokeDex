import PaginationHeaderViewModel from "./PaginationHeaderViewModel"

export default function PaginationHeaderView (props) {
    const {totalPage, page, showStart, showEnd, limit, setLimit, setOffset, count,} = PaginationHeaderViewModel(props);

    return (
        <>
            <div className="flex">
                <div className="flex-1 text-[#5d6169]">
                    แสดง #{showStart}-#{showEnd} จาก {count} · หน้า {page} จาก {totalPage}
                </div>
                <div className="flex gap-3 items-center">
                    <span>จำนวนต่อหน้า</span>
                    <select value={limit} className="border rounded-lg  bg-white p-1.5 w-30" onChange={(e) => {setLimit(Number(e.target.value)); setOffset(0)}}>
                        <option>10</option>
                        <option>20</option>
                        <option>30</option>
                        <option>40</option>
                        <option>50</option>
                        <option>60</option>
                        <option>70</option>
                        <option>80</option>
                        <option>90</option>
                        <option>100</option>
                    </select>
                </div>
            </div>
        </>
    )
}