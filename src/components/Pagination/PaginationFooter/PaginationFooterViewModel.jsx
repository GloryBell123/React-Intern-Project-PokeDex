export default function PaginationFooterViewModel ({count, limit, offset, setOffset, next, nextButton, previous, previousButton, isLoading}) {
    let totalPage = Math.ceil(count/limit);
    const page = Math.floor(offset / limit) + 1;

    let last_offset = Math.max(0, (totalPage - 1) * limit)

    return (
        {totalPage, page, setOffset, next, nextButton, previous, previousButton, isLoading, last_offset, offset, limit}
    )
}