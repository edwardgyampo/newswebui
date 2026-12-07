import { useContext, type ComponentProps } from "react";
import { SearchContext } from "../Search/SearchProvider";
import { SearchInput } from "../SearchInput/SearchInput";
import { searchArticles } from "../../data/searchArticles";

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
