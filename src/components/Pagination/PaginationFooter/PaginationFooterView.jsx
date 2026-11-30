import PaginationFooterViewModel from "./PaginationFooterViewModel"

export default function PaginationFooterView (props) {
    const {totalPage, page, next, nextButton, previous, previousButton, isLoading, last_offset, setOffset, offset, limit} = PaginationFooterViewModel(props);

    const p1 = offset + limit;                // 1 page
    const p2 = offset + (limit+limit);        // 2 page
    const m1 = offset - limit;                // -1 page
    const m2 = offset - (limit+limit);        // -2 page

    return (
        <>
            <div className="flex gap-2 justify-center">
                <button onClick={previousButton} disabled={!previous || isLoading} className="border bg-white disabled:text-[#5d6169] p-1.5 w-27 rounded-lg border-gray-400">
                    &lt; ก่อนหน้า
                </button>

                <button className="border bg-white p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(0)}>
                    1
                </button>

                {page - totalPage === -1 &&(
                        <button className="border bg-yellow-500 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(m1)}>
                            {page-1}
                        </button>
                )}

                {page != 1 && page - totalPage != 0 &&(
                        <button className="border bg-green-400 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(0)}>
                            {page}
                        </button>
                )}
                
                {page === totalPage &&(
                        <button className="border bg-red-400 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(m2)}>
                            {page-2}
                        </button>
                )}

                {page === totalPage &&(
                        <button className="border bg-yellow-500 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(m1)}>
                            {page-1}
                        </button>
                )}

                {page + 1 < totalPage && (
                <button className="border bg-orange-400 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(p1)}>
                    {page+1}
                </button>
                )}
                
                {page + 2 < totalPage && page === 1 && page - totalPage != 0 && (
                <button className="border bg-red-400 p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(p2)}>
                    {page+2}
                </button>              
                )}

                {page + 2 <= totalPage - 1 && (
                <div className="p-1.5 w-5 rounded-lg border-gray-400">
                    ...
                </div>
                )}

                <button className="border bg-white p-1.5 w-10 rounded-lg border-gray-400" onClick={() => setOffset(last_offset)}>
                    {totalPage}     {/* setoffset = last_offset */}
                </button>
                <button onClick={nextButton} disabled={!next || isLoading} className="border bg-white disabled:bg-text-[#5d6169] p-1.5 w-27 rounded-lg border-gray-400">
                    ถัดไป &gt;
                </button>
            </div>
        </>
    )
}