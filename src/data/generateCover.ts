import { faker } from "@faker-js/faker";
import { generateMedia } from "./generateMedia";

export function generateCover() {
    return generateMedia({
        type: "general",
        seed: faker.database.mongodbObjectId(),
        sizes: {
            thumbnail: { width: 240, height: 160 },
            small: { width: 480, height: 320 },
            medium: { width: 960, height: 640 },
            large: { width: 1440, height: 960 },
        }
    });
}
