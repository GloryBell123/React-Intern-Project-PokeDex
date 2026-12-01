import { pageCalc } from '../../../utils/Utils.jsx';

export default function PaginationHeaderViewModel ({count, limit, setLimit, offset, setOffset}) {
    const { totalPage, page, showStart, showEnd } = pageCalc(count, limit, offset);
    
    return (
        {totalPage, page, showStart, showEnd, limit, setLimit, setOffset, count,}
    )
}