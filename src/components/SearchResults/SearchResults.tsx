import { useContext, type ComponentProps, type HTMLProps } from "react";
import { Loading } from "../Loading/Loading";
import { NothingFound } from "../NothingFound/NothingFound";
import { SearchContext } from "../Search/SearchProvider";
import { SearchPagination } from "../SearchPagination/SearchPagination";
import "./SearchResults.css";

export const SearchResults = (props: HTMLProps<HTMLDivElement> & {
    paginationProps?: ComponentProps<typeof SearchPagination>['paginationProps']
}) => {
    const searchCtx = useContext(SearchContext);
    const { className, paginationProps, ...remainderProps } = props;

    const _className = [
        className,
        "SearchResults"
    ].filter(c => c).join(" ");


    return <div
        {...remainderProps}
        className={_className}>

        <div className="SearchResults__container">
            {searchCtx?.searchRequest.loading && <Loading />}

            {!searchCtx?.searchRequest.loading
                && searchCtx?.resultsRendered?.length === 0
                && <NothingFound />}

            {!searchCtx?.searchRequest.loading
                && searchCtx?.searchRequest.data
                && <div className="SearchResults__results">
                    {searchCtx?.resultsRendered}
                </div>}

            <SearchPagination
                paginationProps={paginationProps} />
        </div>

    </div>
}