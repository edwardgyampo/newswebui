import type { Article } from "../../content/collection/Article/model"
import { TrendingArticle } from "../TrendingArticle/TrendingArticle"
import { TrendingArticleSkeleton } from "../TrendingArticle/TrendingArticleSkeleton"
import { View } from "../View/View"
import "./Trending.css"

export const TrendingSkeleton = (props: {
    variant?: React.ComponentProps<typeof TrendingArticle>['variant'],
    articles: Article[]
}) => {

    const { variant = "detailed" } = props;

    return <View className="Trending">
        <div className="Trending__container">
            {props.articles.map?.((article: any) =>
                <TrendingArticleSkeleton
                    key={article.documentId}
                    articleProps={article}
                    variant={variant} />)}
        </div>
    </View>
}