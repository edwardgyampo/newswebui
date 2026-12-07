import { faker } from "@faker-js/faker";
import { generateAvatar } from "./generateAvatar";

export function generateAuthor() {
    return {
        id: faker.number.int(),
        name: faker.person.fullName(),
        profiles: [
            {
                id: faker.number.int(),
                photo: generateAvatar(),
                platform: faker.word.noun(),
                url: faker.internet.url()
            }
        ]
    }
}