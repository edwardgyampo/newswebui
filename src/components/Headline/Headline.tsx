import type { ArticleModel } from "../../models/ArticleModel"
import { Topic } from "../Topic/Topic"
import { View } from "../View/View"
import "./Headline.css"

export const Headline = (props: {
    primaryArticle: ArticleModel,
    secondaryArticle: ArticleModel
}) => {

    return <View className="Headline">
        <Topic
            className="Headline__topic Headline__primaryTopic"
            articleProps={props.primaryArticle} />

        <div className="Headline__rule" />

        <div className="Headline__secondaryTopicContainer">
            <Topic
                className="Headline__topic Headline__secondaryTopic"
                articleProps={props.secondaryArticle}
                variant="compact" />
        </div>
    </View>
}