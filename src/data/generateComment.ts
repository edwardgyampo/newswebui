import { faker } from "@faker-js/faker"
import type { CommentModel } from "../models/CommentModel"
import { generateAuthor } from "./generateAuthor"

export const generateComment = (): CommentModel => {
    return {
        content: faker.lorem.sentence({ min: 2, max: 18 }),
        author: generateAuthor() 
    }
}