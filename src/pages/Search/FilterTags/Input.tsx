import { useContext, type ComponentProps } from "react";
import { SearchContext } from "../../../components/Search/Provider";
import { SearchInput } from "../../../components/SearchInput";
import { searchTags } from "../../../content/collection/Tag/model";

export let timeout_searchKeyword: number = -1;

export function FilterTagsInput(props: ComponentProps<"input">) {
    const searchCtx = useContext(SearchContext);

    return <SearchInput
        ref={props.ref}
        placeholder="tag name"
        onChange={e => {
            clearTimeout(timeout_searchKeyword);
            timeout_searchKeyword = setTimeout(() => {
                searchCtx?.searchRequest.refetch({
                    getData: () => {
                        return searchTags({
                            filter: {
                                name: e.target.value.toLowerCase()
                            }
                        });
                    }
                });
            }, 800);
        }} />;
}
