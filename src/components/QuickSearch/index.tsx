import { useRef } from "react"
import { searchArticles, type Article } from "../../content/collection/Article/model"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import { ArticleCard } from "../AritcleCard"
import { SearchProvider, type RenderResultsFn } from "../Search/Provider"
import { Slide } from "../Slide"
import "./index.css"
import { QuickSearchInput } from "./Input"
import { QuickSearchResults } from "./Results"
import { AdvancedSearchLink } from "./SearchLink"

export const QuickSearch = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const searchRequest = useFakeRequest<Article[]>({
        getData: () => {
            return searchArticles({
                filter: {
                    keywords: inputRef.current?.value.toLowerCase(),
                }
            })
        },
        delay: 600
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