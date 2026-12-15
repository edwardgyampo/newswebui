import { useEffect, type HTMLProps } from "react";
import { classNameFromList } from "../../helpers/classNameFromList";
import { Button } from "../Button/Button";
import "./Pagination.css";

export type PaginationProps = HTMLProps<HTMLDivElement> & {
    pagination?: {
        pageCount: number,
        pageSize: number,
        page: number,
    },
    onChangePage?: (page: number) => void
};

export const Pagination = (props: PaginationProps) => {

    const {
        pagination,
        onChangePage,
        className,
        ...remainderProps
    } = props;

    let {
        pageCount = 0,
        page = 0
    } = pagination || {};


    const pages = Array(pageCount).fill(0).map((_, i) => i + 1);
    const isValidPage = page <= pageCount;

    useEffect(() => {
        if (isValidPage) return;
        props.onChangePage?.(1);
    }, [isValidPage]);

    return <nav
        {...remainderProps}
        className={classNameFromList([
            className,
            "Pagination"
        ])}>

        <ul>
            {<li>
                <Button
                    disabled={page <= 1}
                    aria-label="Go to previous page of search results."
                    label={"‹"}
                    onClick={_ => props.onChangePage?.(page - 1)} />
            </li>}

            {pages.map(n => {
                const siblingCount = 1;
                const isFirstPage = n === 1;
                const isLastPage = n === pageCount;
                const isSiblingPage = (page + siblingCount) >= n && (page - siblingCount) <= n;
                const isPrevSibling = n === page - (siblingCount + 1);
                const isNextSibling = n === page + (siblingCount + 1);

                if (!isFirstPage && !isLastPage && (isPrevSibling || isNextSibling)) {
                    return <span key={n} className="Pagination__ellipses">...</span>
                }

                if (!isFirstPage && !isLastPage && !isSiblingPage) {
                    return;
                }

                return <li key={n}>
                    <Button
                        variant={(() => {
                            if (!isValidPage && isFirstPage) {
                                return "contained"
                            }

                            if (page === n) {
                                return "contained"
                            }

                            return "text";
                        })()}
                        aria-label={`Go to page ${n}`}
                        label={n.toString()}
                        onClick={_ => props.onChangePage?.(n)} />
                </li>
            })}

            {<li>
                <Button
                    disabled={page >= pageCount}
                    label={"›"}
                    aria-label="Go to next page of search results."
                    onClick={_ => onChangePage?.(page + 1)} />
            </li>}
        </ul>

    </nav>
}