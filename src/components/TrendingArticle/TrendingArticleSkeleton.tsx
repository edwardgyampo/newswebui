import { Link as ReactRouterLink } from "react-router"
import { formatDate } from "../../helpers/formatDate"
import { truncateString } from "../../helpers/truncateString"
import { Image } from "../Image/Image"
import { Link } from "../Link/Link"
import { View } from "../View/View"
import "./TrendingArticle.css"
import type { Article } from "../../content/collection/Article/model"

export const TrendingArticleSkeleton = (props: {
    variant: "detailed" | "compact",
    articleProps: Article
}) => {

    const { variant = "detailed" } = props;
    const pageUrl = "", tagUrl = "";

    return <View
        as="article"
        className={`TrendingArticle TrendingArticle--${variant} Skeleton`}>

        <ReactRouterLink
            className="TrendingArticle__tag Skeleton__item"
            to={tagUrl}>
            {props.articleProps.tags?.[0]?.name}
        </ReactRouterLink>

        {variant === "detailed"
            && <ReactRouterLink to={pageUrl}>
                <Image
                    className="TrendingArticle__image Skeleton__item"
                    src={undefined} />
            </ReactRouterLink>}

        <h6 className="TrendingArticle__caption">
            {props.articleProps?.icon?.[0]?.url && <Image
                className="TrendingArticle__captionImage Skeleton__item"
                src={undefined} />}

            <span className="TrendingArticle__captionText Skeleton__item">
                {props.articleProps?.subtitle}
            </span>
        </h6>

        <h5 className="TrendingArticle__title Skeleton__item">
            <ReactRouterLink
                to={pageUrl}
                rel="noopener noreferrer nofollow">
                {props.articleProps.title}
            </ReactRouterLink>
        </h5>

        {variant === "detailed" && <p className="TrendingArticle__description Skeleton__item">
            {truncateString(props.articleProps.description, { max: 240 })}
        </p>}

        <div className="TrendingArticle__spacer"></div>

        <Link
            to={pageUrl}
            rel="noopener noreferrer nofollow"
            label="read now"
            className="TrendingArticle__moreButton Skeleton__item" />

        <div className="TrendingArticle__publishDetails">
            <ReactRouterLink
                to={props.articleProps.authors?.[0]?.profiles?.[0]?.url}
                target="_blank"
                className="TrendingArticle__authorFullName Skeleton__item">
                {props.articleProps.authors?.[0]?.name}
            </ReactRouterLink>

            <span className="TrendingArticle__publishedOn Skeleton__item">
                {formatDate({ date: props.articleProps.publishedAt })}
            </span>
        </div>
    </View>
}