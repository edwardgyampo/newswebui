import { Pagination, type PaginationProps } from "../Pagination/Pagination";

export const SearchPagination = (props: { paginationProps?: Omit<PaginationProps, "pagination"> }) => {

    return <Pagination
        {...props.paginationProps || {} as any}
        pagination={{}} />
}