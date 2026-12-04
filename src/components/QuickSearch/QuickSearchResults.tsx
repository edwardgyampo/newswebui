import { SearchResults } from "../SearchResults/SearchResults";

export const QuickSearchResults = () => {
    
    return <SearchResults
        className="QuickSearch__searchResults"
        paginationProps={{
            onChangePage: (_) => {
                // todo: set pagination current page
            }
        }} />
}