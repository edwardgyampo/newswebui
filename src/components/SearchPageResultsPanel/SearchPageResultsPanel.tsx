import { useRef } from "react";
import { ArticleCard } from "../AritcleCard/ArticleCard";
import { SearchProvider } from "../Search/SearchProvider";
import { searchArticles, type Article } from "../../content/collection/Article/model";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { SearchPageInput } from "../SearchPageInput/SearchPageInput";
import { SearchPageResults } from "../SearchPageResults/SearchPageResults";
import { SelectedParamOptions } from "../SelectedParamOptions/SelectedParamOptions";

export const SearchPageResultsPanel = () => {
    const ref = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest({
        getData: () => {
            return searchArticles({
                filter: {
                    keywords: ref.current?.value.toLowerCase()
                }
            })
        }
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

        <SearchPageInput />

        <SearchPageResults />
    </SearchProvider>
}