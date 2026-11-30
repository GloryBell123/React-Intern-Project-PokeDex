export default function PaginationHeaderViewModel ({count, limit, setLimit, offset, setOffset}) {
    let totalPage = Math.ceil(count/limit);
    const page = Math.floor(offset / limit) + 1;
    let countStart = offset + 1;
    let countEnd = Math.min(offset + limit, count || 0)

    const showStart = String(countStart).padStart(3, '0');
    const showEnd = String(countEnd).padStart(3, '0');

    // offset ของหน้าสุดท้าย เอาไว้กดไปหน้าท้าย || เดี๋ยวค่อยคิดวิธีกดปุ่ม
    // let last_offset = Math.max(0, (totalPage - 1) * limit)

    return (
        {totalPage, page, showStart, showEnd, limit, setLimit, setOffset, count,}
    )
}