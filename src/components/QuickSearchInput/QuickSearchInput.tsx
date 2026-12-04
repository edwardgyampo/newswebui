import { useContext, type ComponentProps } from "react";
import { searchArticles } from "../../content/collection/Article/model";
import { SearchContext } from "../Search/SearchProvider";
import { SearchInput } from "../SearchInput/SearchInput";

export function QuickSearchInput({ ref }: ComponentProps<"input">) {
    const ctx = useContext(SearchContext);

    return <SearchInput
        ref={ref}
        onChange={e => {
            ctx?.searchRequest.refetch({
                getData: () => {
                    return searchArticles({
                        filter: {
                            keywords: e.target.value
                        }
                    })
                }
            })
        }}
        className={"QuickSearch__SearchInput"} />;
}
