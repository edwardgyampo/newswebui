import { SearchResults } from "../../../components/SearchResults";
import { useSelectParam } from "../../../helpers/useSelectParams";

export const AdvancedSearchResults = () => {
    const { setSelectedValues: setSelectedPages } = useSelectParam({ name: "page" });

    return <SearchResults
        className="SearchPage__results"
        paginationProps={{
            onChangePage: (page) => {
                setSelectedPages({ values: [page.toString()] });
            }
        }} />
}