import { useCallback, useState } from "react";

export default function usePage() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10); // Changed default to 10

    const setPageAndLimit = useCallback((page: number, limit: number) => {
        setPage(page);
        setLimit(limit);
    }, []);

    const resetPage = useCallback(() => {
        setPage(1);
    }, []);

    return { page, limit, setPageAndLimit, resetPage };
}

