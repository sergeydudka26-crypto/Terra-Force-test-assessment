import { useCallback, useState } from "react";

export default function usePage() {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);

    const onPageModelChange = useCallback(
        (pageModel: { page: number; pageSize: number }) => {
            setPage(pageModel.page + 1);
            setLimit(pageModel.pageSize);
        },
        [],
    );

    return { page, limit, onPageModelChange };
}
