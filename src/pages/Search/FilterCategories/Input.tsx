import { useContext, type ComponentProps } from "react";
import { SearchContext } from "../../../components/Search/Provider";
import { SearchInput } from "../../../components/SearchInput";
import { searchCategories } from "../../../content/collection/Category/model";

export let timeout_searchKeyword: number = -1;

export function FilterCategoriesInput(props: ComponentProps<"input">) {
    const searchCtx = useContext(SearchContext);

    return <SearchInput
        ref={props.ref}
        searchRequest={searchCtx?.searchRequest}
        placeholder="category name"
        onChange={e => {
            clearTimeout(timeout_searchKeyword);
            timeout_searchKeyword = setTimeout(() => {
                searchCtx?.searchRequest.refetch({
                    getData: () => {
                        return searchCategories({
                            filter: {
                                name: e.target.value.toLowerCase()
                            }
                        })
                    }
                });
            }, 800);
        }} />;
}
