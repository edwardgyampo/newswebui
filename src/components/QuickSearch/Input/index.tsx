import { useContext, type ComponentProps } from "react";
import { searchArticles } from "../../../content/collection/Article/model";
import { SearchContext } from "../../Search/Provider";
import { SearchInput } from "../../SearchInput";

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
                },
                delay: 200
            })
        }}
        className={"QuickSearch__SearchInput"} />;
}
