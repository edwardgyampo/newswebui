import { useRef } from "react"
import { searchArticles, type Article } from "../../content/collection/Article/model"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import { ArticleCard } from "../ArticleCard/ArticleCard"
import { SearchProvider, type RenderResultsFn } from "../Search/SearchProvider"
import { Slide } from "../Slide/Slide"
import { AdvancedSearchLink } from "../AdvancedSearchLink/AdvancedSearchLink"
import "./QuickSearch.css"
import { QuickSearchInput } from "../QuickSearchInput/QuickSearchInput"
import { QuickSearchResults } from "./QuickSearchResults"

export const QuickSearch = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const searchRequest = useFakeRequest<Article[]>({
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

const renderResultsFn: RenderResultsFn = (results: Article[]) => {

    return results.map(article =>
        <ArticleCard
            key={article.documentId}
            modelProps={article} />);
}