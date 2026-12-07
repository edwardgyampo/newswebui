import { useEffect, useRef } from "react";
import { type ArticleModel } from "../../models/ArticleModel";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { useSelectParam } from "../../helpers/useSelectParams";
import { ArticleCard } from "../ArticleCard/ArticleCard";
import { SearchProvider } from "../Search/SearchProvider";
import { SearchPageInput } from "../SearchPageInput/SearchPageInput";
import { SearchPageResults } from "../SearchPageResults/SearchPageResults";
import { SelectedParamOptions } from "../SelectedParamOptions/SelectedParamOptions";
import { searchArticles } from "../../data/searchArticles";

export const SearchPageResultsPanel = () => {
    const ref = useRef<HTMLInputElement>(null);
    const { selectedValues: selectedTags } = useSelectParam({ name: "tags" });
    const { selectedValues: selectedCategories } = useSelectParam({ name: "categories" });
    const { selectedValues: selectedDossiers } = useSelectParam({ name: "dossiers" });
        

    const searchRequest = useFakeRequest({
        getData: () => {
            return searchArticles({
                filter: {
                    keywords: ref.current?.value.toLowerCase(),
                    tags: selectedTags,
                    categories: selectedCategories,
                    dossiers: selectedDossiers
                }
            })
        }
    });

    useEffect(() => {
        searchRequest.refetch();
    }, [selectedTags, selectedCategories, selectedDossiers]);

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: ArticleModel[]) => {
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