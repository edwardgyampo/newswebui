import { AllCategories, getSampleArticle } from "../../content/collection/Article/model";
import { TopicSkeleton } from "../Topic/TopicSkeleton";
import { View } from "../View/View";
import "./Headline.css";

const articleProps = getSampleArticle({ categories: AllCategories });
articleProps.cover.media[0].url = "";

for(let comment of articleProps.comments) {
    comment.author.profiles[0].photo.url = "";
}

export const HeadlineSkeleton = () => {

    return <View className="Headline HeadlineSkeleton">
        <TopicSkeleton
            className="Headline__topic Headline__primaryTopic"
            articleProps={articleProps} />

        <div className="Headline__rule" />

        <div className="Headline__secondaryTopicContainer">
            <TopicSkeleton
                className="Headline__topic Headline__secondaryTopic"
                articleProps={articleProps}
                variant="compact" />
        </div>
    </View>
}