import { faker } from "@faker-js/faker";
import { generateProfiles } from "./generateProfiles";

export function generateAuthor() {
    return {
        id: faker.number.int(),
        name: faker.person.fullName(),
        profiles: generateProfiles({ qty: 1 })
    }
}