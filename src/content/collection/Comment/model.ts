import { faker } from "@faker-js/faker";
import type { Bio } from "../Bio/model";
import { getSampleAuthor } from "../Article/model";

export type Comment = {
    content: string;
    author: Bio
}

export const getSampleComment = (): Comment => {
    return {
        content: faker.lorem.sentence({ min: 2, max: 18 }),
        author: getSampleAuthor() 
    }
}