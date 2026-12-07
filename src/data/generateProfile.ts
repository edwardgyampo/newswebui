import { faker } from "@faker-js/faker";
import { generateAvatar } from "./generateAvatar";
import type { ProfileModel } from "../models/ProfileModel";

export const generateProfile = (): ProfileModel => {
    const platform = faker.word.noun();

    return {
        id: faker.number.int(),
        photo: generateAvatar(),
        platform: platform,
        url: `https://www.${platform}.com`
    }
}