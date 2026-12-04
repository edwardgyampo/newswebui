import { SearchResults } from "../SearchResults/SearchResults";
import { useSelectParam } from "../../helpers/useSelectParams";

export const SearchPageResults = () => {
    const { setSelectedValues: setSelectedPages } = useSelectParam({ name: "page" });

    return <SearchResults
        className="SearchPage__results"
        paginationProps={{
            onChangePage: (page) => {
                setSelectedPages({ values: [page.toString()] });
            }
        }} />
}