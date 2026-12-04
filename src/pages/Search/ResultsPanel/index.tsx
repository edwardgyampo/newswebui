import { useRef } from "react";
import { ArticleCard } from "../../../components/AritcleCard";
import { SearchProvider } from "../../../components/Search/Provider";
import { searchArticles, type Article } from "../../../content/collection/Article/model";
import { useFakeRequest } from "../../../helpers/useFakeRequest";
import { AdvancedSearchResultsInput } from "../Input";
import { AdvancedSearchResults } from "../Results";
import { SelectedParamOptions } from "../SelectedParamOptions";

export const SearchPageResultsPanel = () => {
    const ref = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest({
        getData: () => {
            return searchArticles({
                filter: {
                    keywords: ref.current?.value.toLowerCase()
                }
            })
        },
        delay: 200
    });

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: Article[]) => {
            return results.map(article => {

                return <ArticleCard
                    key={article.id}
                    modelProps={article} />
            });
        }}>

        <SelectedParamOptions />

        <AdvancedSearchResultsInput />

        <AdvancedSearchResults />
    </SearchProvider>
}