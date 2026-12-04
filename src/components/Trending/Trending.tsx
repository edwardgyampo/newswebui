import type { Article } from "../../content/collection/Article/model"
import { TrendingArticle } from "../TrendingArticle/TrendingArticle"
import { View } from "../View/View"
import "./Trending.css"

export const Trending = (props: {
    variant?: React.ComponentProps<typeof TrendingArticle>['variant'],
    articles: Article[]
}) => {

    const { variant = "detailed" } = props;

    return <View className="Trending">
        <div className="Trending__container">
            {props.articles.map?.((article: any) =>
                <TrendingArticle
                    key={article.documentId}
                    articleProps={article}
                    variant={variant} />)}
        </div>
    </View>
}