import { faker } from "@faker-js/faker"
import { articles, type Article } from "../../collection/Article/model"
import { getSampleBio, type Bio } from "../../collection/Bio/model"
import { getSampleLogo, type Logo } from "../../collection/Logo/model"

export type Site = {
    logo: Logo,
    bio: Bio,
    recommendedArticles: Article[],
}


export const getSite = (): Site => {
    return {
        logo: getSampleLogo(),
        bio: getSampleBio(),
        recommendedArticles: faker.helpers.arrayElements(articles, 6)
    }
}