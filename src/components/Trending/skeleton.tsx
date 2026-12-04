import type { Article } from "../../content/collection/Article/model"
import { TrendingArticle } from "../TrendingArticle"
import { TrendingArticleSkeleton } from "../TrendingArticle/skeleton"
import { View } from "../View"
import "./index.css"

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