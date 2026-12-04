import { Pagination, type PaginationProps } from "../Pagination";

export const SearchPagination = (props: { paginationProps?: Omit<PaginationProps, "pagination"> }) => {
    // const searchCtx = useContext(SearchContext);

    return <Pagination
        {...props.paginationProps || {} as any}
        pagination={{}} />
}