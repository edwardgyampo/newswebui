import { faker } from "@faker-js/faker";
import type { ProfileModel } from "../models/ProfileModel";
import { generateAvatar } from "./generateAvatar";
import { generatePlatforms } from "./generatePlatforms";

export const generateProfile = (): ProfileModel => {
    const platform = generatePlatforms(1)[0];
    
    return {
        id: faker.number.int(),
        photo: generateAvatar(),
        platform: platform,
        url: `https://www.${platform.toLowerCase()}.com`
    }
}