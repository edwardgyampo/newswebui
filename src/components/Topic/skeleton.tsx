import type { HTMLProps } from 'react';
import { Link as ReactRouterLink, useNavigate } from "react-router";
import { getAbsoluteImageUrl } from "../../content/collection/Media/model";
import { classNameFromList } from '../../helpers/classNameFromList';
import { truncateString } from '../../helpers/truncateString';
import { Image } from "../Image";
import { Link } from '../Link';
import { OpinionSkeleton } from '../Opinion/skeleton';
import { Rule } from "../Rule";
import { View } from "../View";
import "./index.css";
import type { Article } from '../../content/collection/Article/model';

interface Props extends HTMLProps<HTMLDivElement> {
    articleProps: Article;
    variant?: "detailed" | "compact";
}

export const TopicSkeleton = (props: Props) => {
    const {
        articleProps,
        variant = "detailed"
    } = props;

    const composedClassName = classNameFromList([
        props.className,
        `Topic`,
        `Topic--${variant}`,
        "Skeleton"
    ]);

    const pageUrl = `/article/${articleProps.documentId}/${articleProps.slug}`;
    const navigate = useNavigate();

    return <View
        as="article"
        className={composedClassName}
        onClick={() => {
            navigate(pageUrl);
        }}>
            
        <h1 className="Topic__title Skeleton__item">
            <ReactRouterLink
                to={pageUrl}>
                {articleProps.title}
            </ReactRouterLink>
        </h1>

        <ReactRouterLink
            to={articleProps.authors?.[0].profiles?.[0]?.url || "#"}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="Topic__authorFullName Skeleton__item">
            {articleProps.authors?.[0]?.name}
        </ReactRouterLink>

        <div className="Topic__comment">
            <div className="Topic__description Skeleton__item">
                {truncateString(articleProps.description, { max: 240 })}
            </div>

            <Link
                className="Topic__moreButton Skeleton__item"
                to={pageUrl}
                label={"read more"}
                aria-label="Go to the full article page."
                buttonProps={{ variant: "text" }} />
        </div>

        {variant === "detailed" && <Rule orientation="horizontal" />}

        {variant === "detailed" &&
            <OpinionSkeleton
                className="Topic__opinion"
                commentProps={props.articleProps.comments?.[0]} />}

        <ReactRouterLink
            to={pageUrl}
            className="Topic__image Skeleton__item">
            <Image
                className="Topic__image"
                src={articleProps.cover?.media?.[0]?.url &&
                    getAbsoluteImageUrl({ url: articleProps.cover?.media?.[0]?.formats?.small.url })}
                alt="Failed to load image" />
        </ReactRouterLink>
    </View>
}