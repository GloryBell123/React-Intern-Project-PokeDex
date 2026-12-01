import PaginationFooterViewModel from "./PaginationFooterViewModel"

export default function PaginationFooterView (props) {
    const {totalPage, page, next, nextButton, previous, previousButton, isLoading, last_offset, setOffset, offset, limit} = PaginationFooterViewModel(props);

    const p1 = offset + limit;                // 1 page
    const p2 = offset + (limit+limit);        // 2 page
    const m1 = offset - limit;                // -1 page
    const m2 = offset - (limit+limit);        // -2 page

    const selected = "bg-[#d7262e] text-white";
    let currentPage = page;

    return (
        <>
        {/* if current page === page => classname ? */}
            <div className="flex gap-2 justify-center">
                <button onClick={previousButton} disabled={!previous || isLoading} className="border bg-white disabled:text-[#5d6169] p-1.5 w-27 rounded-lg border-gray-400 hover:scale-110">
                    &lt; ก่อนหน้า
                </button>

                <button className={`border ${currentPage === 1 ? `${selected} active:rotate-20` : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(0)}>
                    1
                </button>

                {page - totalPage === -1 &&(
                        <button className={`border ${currentPage === page-1 ? selected : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(m1)}>
                            {page-1}
                        </button>
                )}

                {/* กดย้อนกลับไปหน้าก่อน */}
                {page > 2 && page - totalPage != 0 && page - totalPage < -1 &&(
                        <button className={`border ${currentPage === page-1 ? selected: "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(m1)}>
                            {page-1}
                        </button>
                )}

                {page != 1 && page - totalPage != 0 &&(
                        <button className={`border ${currentPage === page ? `${selected} active:rotate-20` : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`}>
                            {page}
                        </button>
                )}
                
                {page === totalPage &&(
                        <button className={`border ${currentPage === page-2 ? selected : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(m2)}>
                            {page-2}
                        </button>
                )}

                {page === totalPage &&(
                        <button className={`border ${currentPage === page-1 ? selected : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(m1)}>
                            {page-1}
                        </button>
                )}

                {page + 1 < totalPage && (
                <button className={`border ${currentPage === page+1 ? selected : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(p1)}>
                    {page+1}
                </button>
                )}
                
                {page + 2 < totalPage && page === 1 && page - totalPage != 0 && (
                <button className={`border ${currentPage === page+2 ? selected : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(p2)}>
                    {page+2}
                </button>              
                )}

                {page + 2 <= totalPage - 1 && (
                <div className="p-1.5 w-5 rounded-lg border-gray-400">
                    ...
                </div>
                )}

                <button className={`border ${currentPage === totalPage ? `${selected} active:rotate-20` : "bg-white"} p-1.5 w-10 rounded-lg border-gray-400 hover:scale-110`} onClick={() => setOffset(last_offset)}>
                    {totalPage}     {/* setoffset = last_offset */}
                </button>
                <button onClick={nextButton} disabled={!next || isLoading} className="border bg-white disabled:bg-text-[#5d6169] p-1.5 w-27 rounded-lg border-gray-400 hover:scale-110">
                    ถัดไป &gt;
                </button>
            </div>
        </>
    )
}