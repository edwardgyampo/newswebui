import { faker } from "@faker-js/faker"
import type { SeoModel } from "../models/SeoModel"
import { generateAvatar } from "./generateAvatar"

export const generateSeo = (): SeoModel => {

    return {
        id: faker.number.int(),
        documentId: faker.string.uuid(),
        title: faker.lorem.sentence({ min: 2, max: 15 }),
        description: faker.lorem.sentence({ min: 140, max: 160 }),
        image: generateAvatar()
    }
}