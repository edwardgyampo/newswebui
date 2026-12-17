import { Error } from "../../components/Error/Error"
import { Headline } from "../../components/Headline/Headline"
import { HeadlineSkeleton } from "../../components/Headline/HeadlineSkeleton"
import { Page } from "../../components/Page/Page"
import { ScrollTo } from "../../components/ScrollTo/ScrollTo"
import { StaggeredRender } from "../../components/StaggeredRender/StaggeredRender"
import { Trending } from "../../components/Trending/Trending"
import { TrendingSkeleton } from "../../components/Trending/TrendingSkeleton"
import { View } from "../../components/View/View"
import { generateArticles } from "../../data/generateArticles"
import { home } from "../../data/home"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import "./HomePage.css"

export const HomePage = () => {

    const homePageRequest = useFakeRequest({
        getData: () => {
            return home;
        },
        fail: false,
        error: {
            name: "404 Error",
            message: "Homepage Not Found"
        }
    });


    return <>
        {homePageRequest.error && <Page as="main">
            <Error
                errorProps={homePageRequest.error}
                buttonProps={{
                    onClick: () => homePageRequest.refetch(),
                    label: "Retry",
                    "aria-label": "Retry loading home page."
                }} />
        </Page>}

        {homePageRequest.loading && <Page as="main">
            <StaggeredRender delay={300}>
                <View>
                    <HeadlineSkeleton />

                    <TrendingSkeleton
                        articles={generateArticles({ qty: 6 })} />

                </View>

                <ScrollTo top={0} behavior="smooth" />
            </StaggeredRender>
        </Page>}

        {homePageRequest.data && <Page as="main">
            <Headline
                primaryArticle={homePageRequest.data.headline.featured}
                secondaryArticle={homePageRequest.data.headline.related} />

            <Trending
                articles={homePageRequest.data.trending} />
        </Page>}
    </>
}