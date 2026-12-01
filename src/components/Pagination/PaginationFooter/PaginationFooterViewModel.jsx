import { pageCalc } from '../../../utils/Utils.jsx';

export default function PaginationFooterViewModel ({count, limit, offset, setOffset, next, nextButton, previous, previousButton, isLoading}) {
    const { totalPage, page, last_offset } = pageCalc(count, limit, offset);

    return (
        {totalPage, page, setOffset, next, nextButton, previous, previousButton, isLoading, last_offset, offset, limit}
    )
}