import { faker } from "@faker-js/faker";
import type { HomeModel } from "../models/HomeModel";
import { articles } from "./articles";
import { generateHeadline } from "./generateHeadline";
import { generateSeo } from "./generateSeo";


export const generateHome = (): HomeModel => {
    return {
        headline: generateHeadline(),
        trending: faker.helpers.arrayElements(articles, {
            min: 6,
            max: 12
        }),
        seo: generateSeo()
    }
};