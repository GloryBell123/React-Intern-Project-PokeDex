function pageCalc(count, limit, offset) {
    let totalPage = Math.ceil(count/limit);
    const page = Math.floor(offset / limit) + 1;

    let countStart = offset + 1;
    let countEnd = Math.min(offset + limit, count || 0)

    const showStart = String(countStart).padStart(3, '0');
    const showEnd = String(countEnd).padStart(3, '0');

    let last_offset = Math.max(0, (totalPage - 1) * limit)

    return { totalPage, page, showStart, showEnd, last_offset };
}

function checkResponse(response) {
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response;
}

function getURL(apiUrl) {
    const url = new URL(apiUrl);
    const id = Number(url.searchParams.get("id"));
    const limit = Number(url.searchParams.get("limit"));
    const offset = Number(url.searchParams.get("offset"));
    return { id, limit, offset };
}

export { pageCalc, checkResponse, getURL };