import { SearchResults } from "../SearchResults";

export const QuickSearchResults = () => {
    
    return <SearchResults
        className="QuickSearch__searchResults"
        paginationProps={{
            onChangePage: (_) => {
                // set pagination current page
            }
        }} />
}