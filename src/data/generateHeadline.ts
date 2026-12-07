import { faker } from "@faker-js/faker"
import type { HeadlineModel } from "../models/HeadlineModel"
import { articles } from "./articles"

export const generateHeadline = (): HeadlineModel => {
    return {
        id: faker.number.int(),
        documentId: faker.string.uuid(),
        title: faker.lorem.sentence({ min: 2, max: 15 }),
        featured: faker.helpers.arrayElement(articles),
        related: faker.helpers.arrayElement(articles)
    }
}