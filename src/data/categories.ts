import { faker } from "@faker-js/faker";
import type { CategoryModel } from "../models/CategoryModel";

export const categories: CategoryModel[] =
    faker.helpers.uniqueArray(faker.word.noun, 16).map((name) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            name: name,
            children: []
        }
    });