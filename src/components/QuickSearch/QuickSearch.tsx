import { useRef } from "react"
import { type ArticleModel } from "../../models/ArticleModel"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import { ArticleCard } from "../ArticleCard/ArticleCard"
import { SearchProvider, type RenderResultsFn } from "../Search/SearchProvider"
import { Slide } from "../Slide/Slide"
import { AdvancedSearchLink } from "../AdvancedSearchLink/AdvancedSearchLink"
import "./QuickSearch.css"
import { QuickSearchInput } from "../QuickSearchInput/QuickSearchInput"
import { QuickSearchResults } from "./QuickSearchResults"
import { searchArticles } from "../../data/searchArticles"

export const QuickSearch = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const searchRequest = useFakeRequest<ArticleModel[]>({
        getData: () => {
            return searchArticles({
                filter: {
                    keywords: inputRef.current?.value.toLowerCase(),
                }
            })
        }
    });


    return <Slide
        className="QuickSearch"
        name="quicksearch">

        <SearchProvider
            searchRequest={searchRequest}
            renderResultsFn={renderResultsFn}>

            <QuickSearchInput ref={inputRef} />

            <QuickSearchResults />

            <AdvancedSearchLink />

        </SearchProvider>
    </Slide>
}

const renderResultsFn: RenderResultsFn = (results: ArticleModel[]) => {

    return results.map(article =>
        <ArticleCard
            key={article.documentId}
            modelProps={article} />);
}