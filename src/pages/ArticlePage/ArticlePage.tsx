import { useEffect } from "react"
import { Link as ReactRouterLink, useNavigate, useParams } from "react-router"
import { BlocksRenderer } from "../../components/BlocksRenderer"
import { Error } from "../../components/Error/Error"
import { HorizontalList } from "../../components/HorizontalList/HorizontalList"
import { Image } from "../../components/Image/Image"
import { Link } from "../../components/Link/Link"
import { Page } from "../../components/Page/Page"
import { ScrollTo } from "../../components/ScrollTo/ScrollTo"
import { StaggeredRender } from "../../components/StaggeredRender/StaggeredRender"
import { TrendingArticle } from "../../components/TrendingArticle/TrendingArticle"
import { type ArticleModel } from "../../models/ArticleModel"
import { type SiteModel } from "../../models/SiteModel"
import { formatDate } from "../../helpers/formatDate"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import "./ArticlePage.css"
import { ArticlePageSkeleton } from "./ArticlePageSkeleton"
import { getArticleById } from "../../data/getArticleById"
import { generateSite } from "../../data/generateSite"

export const ArticlePage = () => {
    const navigate = useNavigate();
    const params: { id?: string, slug?: string } = useParams();

    const articleRequestArgs = {
        getData: () => {
            return getArticleById({
                documentId: params.id || ""
            })
        }
    };

    const articleRequest = useFakeRequest<ArticleModel>(articleRequestArgs);
    const cover = articleRequest.data?.cover?.media?.[0];

    const siteRequest = useFakeRequest<SiteModel>({
        getData: () => {
            return generateSite();
        }
    });

    useEffect(() => {
        if (!params.id) return;

        [siteRequest, articleRequest].forEach(request => {
            request?.refetch();
        });

    }, [
        params.id,
        siteRequest.refetch,
        articleRequest.refetch
    ]);

    useEffect(() => {
        if (!articleRequest.data) return;
        const id = articleRequest.data?.documentId;
        const slug = articleRequest.data?.slug;
        const correctUrl = `/article/${id}/${slug}`;
        if (location.pathname === correctUrl) return;
        navigate(correctUrl, { replace: true });
    }, [
        articleRequest.data
    ]);

    const pageProps = { className: "ArticlePage" };


    return <>

        {articleRequest.error && <Page {...pageProps}>
            <Error
                buttonProps={{
                    onClick: () => articleRequest.refetch(),
                    label: "retry",
                    "aria-label": "Retry loading article page."
                }}
                errorProps={{
                    name: articleRequest.error.name,
                    message: "Article not found."
                }} />
        </Page>}

        {!(articleRequest.loading || articleRequest.error || articleRequest.data)
            && <Page {...pageProps}>
                <Error
                    buttonProps={{
                        onClick: () => navigate("/"),
                        label: "Back to Home",
                        "aria-label": "Retry loading article page."
                    }}
                    errorProps={{
                        name: "404: Not Found",
                        message: "Dynamic Page Lost"
                    }} />
            </Page>}


        {articleRequest.loading && <Page {...pageProps}>
            <StaggeredRender delay={300}>
                <ArticlePageSkeleton />

                <ScrollTo top={0} behavior="smooth" />
            </StaggeredRender>
        </Page>}

        {!articleRequest.loading
            && articleRequest.data
            && <Page key={articleRequest.data?.documentId} {...pageProps}>
                <HorizontalList className="ArticlePage__tags">
                    {articleRequest.data.tags?.slice(0, 9).map?.(tag =>
                        <Link
                            key={tag.id}
                            className="ArticlePage__tag"
                            label={tag?.name}
                            to={`/search?tags=${tag?.name}`} />
                    )}
                </HorizontalList>

                <main>
                    {articleRequest.data.subtitle && <h2 className="ArticlePage__caption">
                        {articleRequest.data.subtitle}
                    </h2>}

                    <h1 className="ArticlePage__title">
                        {articleRequest.data.title}
                    </h1>

                    <p className="ArticlePage__description">
                        {articleRequest.data.description}
                    </p>

                    <div className="ArticlePage__authorLabel">
                        <span>by&nbsp;</span>
                        <ReactRouterLink
                            className="ArticlePage__authorFullName"
                            target="_blank"
                            to={articleRequest.data.authors?.[0].profiles?.[0].url}>
                            {articleRequest.data.authors?.[0]?.name}
                        </ReactRouterLink>
                    </div>

                    <div className="ArticlePage__publishedOn">
                        Published on&nbsp;{formatDate({ date: articleRequest.data.publishedAt })}
                    </div>

                    <div className="ArticlePage__imageContainer">
                        
                        <Image
                            alt={articleRequest.data.cover?.media?.[0]?.alt}
                            {...cover ? { src: cover.formats?.large.url } : {}} />

                    </div>

                    <div className="ArticlePage__imageLabel">
                        <span className="ArticlePage__imageTitle">
                            {articleRequest.data.cover?.media?.[0]?.caption}
                        </span>

                        {articleRequest.data.cover?.author &&
                            <span className="ArticlePage__imageAuthor">
                                <span>Photo by&nbsp;</span>

                                <ReactRouterLink
                                    className="ArticlePage__imageAuthorFullName"
                                    target="_blank"
                                    to={articleRequest.data.cover?.author?.profiles?.[0].url}>
                                    {articleRequest.data.cover?.author?.name}
                                </ReactRouterLink>
                            </span>}
                    </div>

                    <div className="ArticlePage__richText">
                        {articleRequest.data.content && <BlocksRenderer
                            content={articleRequest.data.content} />}
                    </div>
                </main>

                {!(articleRequest.loading || siteRequest?.loading)
                    && articleRequest.data && siteRequest?.data
                    && <div className="ArticlePage__recommended">
                        <p className="ArticlePage__recommendedTitle">
                            Recommended Articles
                        </p>

                        <div className="ArticlePage__recommendedTopics">
                            {siteRequest.data.recommendedArticles
                                .filter(article => article.documentId !== params.id)
                                .map((article, i) =>
                                    <TrendingArticle
                                        key={i}
                                        articleProps={article}
                                        variant="compact" />)}
                        </div>
                    </div>}
            </Page>}

    </>
}