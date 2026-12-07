import { faker } from "@faker-js/faker"
import { generateBio } from "./generateBio"
import { generateLogo } from "./generateLogo"
import { articles } from "./articles"
import type { SiteModel } from "../models/SiteModel"


export const generateSite = (): SiteModel => {
    return {
        logo: (() => {
            const media = generateLogo();
            media.dark.url = "/logo-dark.svg";
            media.light.url = "/logo-light.svg";
            return media;
        })(),
        bio: generateBio(),
        recommendedArticles: faker.helpers.arrayElements(articles, 6)
    }
};