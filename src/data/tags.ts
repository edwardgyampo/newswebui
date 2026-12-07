import { faker } from "@faker-js/faker";
import type { TagModel } from "../models/TagModel";

export const tags: TagModel[] =
    faker.helpers.uniqueArray(faker.word.noun, 12).map((name) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            name: name
        }
    });