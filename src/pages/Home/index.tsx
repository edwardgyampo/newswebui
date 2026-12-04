import { Error } from "../../components/Error/Error"
import { Headline } from "../../components/Headline"
import { HeadlineSkeleton } from "../../components/Headline/skeleton"
import { Page } from "../../components/Page"
import { ScrollTo } from "../../components/ScrollTo"
import { StaggeredRender } from "../../components/StaggeredRender"
import { Trending } from "../../components/Trending"
import { TrendingSkeleton } from "../../components/Trending/skeleton"
import { View } from "../../components/View"
import { AllCategories, getSampleArticles } from "../../content/collection/Article/model"
import { getSampleHome } from "../../content/single/Home/model"
import { useFakeRequest } from "../../helpers/useFakeRequest"
import "./index.css"

export const HomePage = () => {

    const homePageRequest = useFakeRequest({
        getData: () => getSampleHome(),
        delay: 1200
    });

    console.log(homePageRequest);
    


    return <>
        {homePageRequest.error && <Page as="main">
            <Error
                errorProps={{
                    message: "Sorry! Something went wrong while loading the home page.",
                    name: homePageRequest.error.name
                }}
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

                    <TrendingSkeleton articles={getSampleArticles({
                        qty: 6,
                        categories: AllCategories
                    })} />

                </View>

                <ScrollTo top={0} behavior="smooth" />
            </StaggeredRender>
        </Page>}

        {homePageRequest.data &&
            <Page as="main">
                <Headline
                    primaryArticle={homePageRequest.data.headline.featured}
                    secondaryArticle={homePageRequest.data.headline.related} />

                <Trending
                    articles={homePageRequest.data.trending} />
            </Page>}
    </>
}