import { faker } from "@faker-js/faker";
import { generateMedia } from "./generateMedia";

export function generateAvatar() {
    return generateMedia({
        type: "avatar",
        seed: faker.database.mongodbObjectId(),
        sizes: {
            thumbnail: { width: 48, height: 48 },
            small: { width: 48, height: 48 },
            medium: { width: 48, height: 48 },
            large: { width: 48, height: 48 },
        }
    });
}