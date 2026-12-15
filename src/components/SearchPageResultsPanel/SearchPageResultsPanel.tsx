import { useEffect, useRef } from "react";
import { searchArticles } from "../../data/searchArticles";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { useSelectParam } from "../../helpers/useSelectParams";
import { type ArticleModel } from "../../models/ArticleModel";
import { ArticleCard } from "../ArticleCard/ArticleCard";
import { SearchProvider } from "../Search/SearchProvider";
import { SearchPageInput } from "../SearchPageInput/SearchPageInput";
import { SearchResults } from "../SearchResults";
import { SelectedParamOptions } from "../SelectedParamOptions/SelectedParamOptions";


export const SearchPageResultsPanel = () => {
    const ref = useRef<HTMLInputElement>(null);
    const { setSelectedValues: setSelectedPages } = useSelectParam({ name: "page" });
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

        <SearchResults
            className="SearchPage__results"
            paginationProps={{
                onChangePage: (page) => {
                    setSelectedPages({ values: [page.toString()] });
                }
            }} />
    </SearchProvider>
}