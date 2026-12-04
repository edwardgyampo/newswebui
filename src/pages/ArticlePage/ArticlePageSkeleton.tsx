import { faker } from '@faker-js/faker';
import { Link as ReactRouterLink } from "react-router";
import { BlocksRenderer } from '../../components/BlocksRenderer';
import { HorizontalList } from '../../components/HorizontalList/HorizontalList';
import { Image } from '../../components/Image/Image';
import { Link } from '../../components/Link/Link';
import { Page } from '../../components/Page/Page';
import { TrendingArticleSkeleton } from '../../components/TrendingArticle/TrendingArticleSkeleton';
import { articles } from '../../content/collection/Article/model';
import { getAbsoluteImageUrl } from "../../content/collection/Media/model";
import { classNameFromList } from '../../helpers/classNameFromList';
import { formatDate } from '../../helpers/formatDate';
import "./ArticlePage.css";


const article = faker.helpers.arrayElement(articles);

export const ArticlePageSkeleton = () => {

    const composedClassName = classNameFromList([
        `ArticlePage`,
        "Skeleton"
    ]);

    return <Page
        key={faker.database.mongodbObjectId()}
        className={composedClassName}>

        <HorizontalList className="ArticlePage__tags">
            {article.tags?.slice(0, 9).map?.(tag =>
                <Link
                    key={tag.id}
                    className="ArticlePage__tag Skeleton__item"
                    label={tag?.name}
                    to={`/search?tags=${tag?.name}`} />
            )}
        </HorizontalList>

        <main>
            {article.subtitle && <h2 className="ArticlePage__caption Skeleton__item">
                {article.subtitle}
            </h2>}

            <h1 className="ArticlePage__title Skeleton__item">
                {article.title}
            </h1>

            <p className="ArticlePage__description Skeleton__item">
                {article.description}
            </p>

            <div className="ArticlePage__authorLabel Skeleton__item">
                <span>by&nbsp;</span>
                <ReactRouterLink
                    className="ArticlePage__authorFullName"
                    target="_blank"
                    to={article.authors?.[0].profiles?.[0].url}>
                    {article.authors?.[0]?.name}
                </ReactRouterLink>
            </div>

            <div className="ArticlePage__publishedOn Skeleton__item">
                Published on&nbsp;{formatDate({ date: article.publishedAt })}
            </div>

            <div className="ArticlePage__imageContainer">
                <Image
                    className="Skeleton__item"
                    alt={article.cover?.media?.[0]?.alt}
                    src={getAbsoluteImageUrl({
                        url: article.cover?.media?.[0].url
                    })} />
            </div>

            <div className="ArticlePage__imageLabel">
                <span className="ArticlePage__imageTitle Skeleton__item">
                    {article.cover?.media?.[0]?.caption}
                </span>

                {article.cover?.author &&
                    <span className="ArticlePage__imageAuthor Skeleton__item">
                        <span>Photo by&nbsp;</span>

                        <ReactRouterLink
                            className="ArticlePage__imageAuthorFullName"
                            target="_blank"
                            to={article.cover?.author?.profiles?.[0].url}>
                            {article.cover?.author?.name}
                        </ReactRouterLink>
                    </span>}
            </div>

            <div className="ArticlePage__richText Skeleton__item">
                {article.content && <BlocksRenderer
                    content={article.content} />}
            </div>
        </main>

        <div className="ArticlePage__recommended">
            <p className="ArticlePage__recommendedTitle Skeleton__item">
                Recommended Articles
            </p>

            <div className="ArticlePage__recommendedTopics">
                {faker.helpers.arrayElements(articles, 9)
                    .map?.((article: any) =>
                        <TrendingArticleSkeleton
                            key={article.documentId}
                            articleProps={article}
                            variant={"compact"} />)}
            </div>
        </div>
    </Page>
}