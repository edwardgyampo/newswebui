import { useContext, type ComponentProps } from "react";
import { SearchContext } from "../../../components/Search/Provider";
import { SearchInput } from "../../../components/SearchInput";
import { useSelectParam } from "../../../helpers/useSelectParams";
import { searchArticles } from "../../../content/collection/Article/model";

export let timeout_searchKeyword: number = -1;

export function AdvancedSearchResultsInput({ ref }: ComponentProps<"input">) {
    const {
        selectedValues: selectedKeywords, setSelectedValues: setSelectedKeywords
    } = useSelectParam({ name: "keywords" });

    const searchCtx = useContext(SearchContext);
    const paramValue = selectedKeywords[0] || "";

    return <SearchInput
        ref={ref}
        defaultValue={paramValue}
        onChange={e => {
            clearTimeout(timeout_searchKeyword);
            timeout_searchKeyword = setTimeout(() => {
                setSelectedKeywords({ values: [e.target.value.toString()] });
                searchCtx?.searchRequest.refetch({
                    getData: () => {
                        return searchArticles({
                            filter: {
                                keywords: e.target.value.toString()
                            }
                        })
                    },
                    delay: 200
                });
            }, 800);
        }}
        placeholder="Search article title"
        className="SearchPage__searchInput" />;
}
