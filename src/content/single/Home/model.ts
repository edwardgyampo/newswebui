import { faker } from "@faker-js/faker"
import { articles, type Article } from "../../collection/Article/model"
import { getSampleHeadline, type Headline } from "../../collection/Headline/model"
import { getSampleSeo, type Seo } from "../../collection/Seo/model"

export type Home = {
    headline: Headline,
    trending: Article[],
    seo: Seo
}

export const getSampleHome = (): Home => {
    return {
        headline: getSampleHeadline(),
        trending: faker.helpers.arrayElements(articles, { min: 6, max: 12 }),
        seo: getSampleSeo()
    }
} 