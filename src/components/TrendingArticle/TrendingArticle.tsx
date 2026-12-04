import { Link as ReactRouterLink, useNavigate } from "react-router"
import { formatDate } from "../../helpers/formatDate"
import { getAbsoluteImageUrl } from "../../content/collection/Media/model"
import { truncateString } from "../../helpers/truncateString"
import { Image } from "../Image/Image"
import { Link } from "../Link/Link"
import { View } from "../View/View"
import "./TrendingArticle.css"
import type { Article } from "../../content/collection/Article/model"


export const TrendingArticle = (props: {
    variant: "detailed" | "compact",
    articleProps: Article
}) => {

    const { variant = "detailed" } = props;

    const pageUrl = `/article/${props.articleProps?.documentId}/${props.articleProps?.slug}`;
    const tagUrl = `/search?tags=${props.articleProps.tags?.[0]?.name}`;
    const navigate = useNavigate();


    function hideDropdownMenu() {
        const dropdownMenu = document.querySelector(".DropdownMenu");
        if (dropdownMenu) {
            dropdownMenu.classList.remove("DropdownMenu--active");
        }
    }

    return <View
        as="article"
        onClick={() => {
            hideDropdownMenu();
            navigate(pageUrl);
        }}
        className={`TrendingArticle TrendingArticle--${variant}`}>

        <ReactRouterLink
            className="TrendingArticle__tag"
            to={tagUrl}>
            {props.articleProps.tags?.[0]?.name}
        </ReactRouterLink>

        {variant === "detailed"
            && <ReactRouterLink to={pageUrl}>
                <Image
                    className="TrendingArticle__image"
                    src={getAbsoluteImageUrl({
                        url: props.articleProps?.cover?.media?.[0]?.formats?.small?.url
                    })} />
            </ReactRouterLink>}

        {props.articleProps?.subtitle && <h6 className="TrendingArticle__caption">
            {props.articleProps?.icon?.[0]?.url && <Image
                className="TrendingArticle__captionImage"
                src={getAbsoluteImageUrl({
                    url: props.articleProps?.icon?.[0]?.url
                })} />}

            <span className="TrendingArticle__captionText">
                {props.articleProps?.subtitle}
            </span>
        </h6>}

        <h5 className="TrendingArticle__title">
            <ReactRouterLink
                to={pageUrl}
                rel="noopener noreferrer nofollow">
                {props.articleProps.title}
            </ReactRouterLink>
        </h5>

        {variant === "detailed" && <p className="TrendingArticle__description">
            {truncateString(props.articleProps.description, { max: 240 })}
        </p>}

        <div className="TrendingArticle__spacer"></div>

        <Link
            to={pageUrl}
            rel="noopener noreferrer nofollow"
            label="read now"
            className="TrendingArticle__moreButton" />

        <div className="TrendingArticle__publishDetails">
            <ReactRouterLink
                to={props.articleProps.authors?.[0]?.profiles?.[0]?.url}
                target="_blank"
                className="TrendingArticle__authorFullName">
                {props.articleProps.authors?.[0]?.name}
            </ReactRouterLink>

            <span className="TrendingArticle__publishedOn">
                {formatDate({ date: props.articleProps.publishedAt })}
            </span>
        </div>
    </View>
}