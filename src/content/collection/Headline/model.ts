import { faker } from "@faker-js/faker";
import { articles, type Article } from "../Article/model";

export type Headline = {
    id: number,
    documentId: string,
    title: string;
    featured: Article;
    related: Article
}

export const getSampleHeadline = (): Headline => {
    return {
        id: faker.number.int(),
        documentId: faker.string.uuid(),
        title: faker.lorem.sentence({ min: 2, max: 15 }),
        featured: faker.helpers.arrayElement(articles),
        related: faker.helpers.arrayElement(articles)
    }
}