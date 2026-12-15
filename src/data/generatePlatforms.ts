import { faker } from "@faker-js/faker";
import type { IconName } from "../components/Icon";

export const generatePlatforms = (count: number) => {
    const platforms = [
        "LinkedIn",
        "Facebook",
        "Instagram"
    ] as IconName[];

    return faker.helpers.arrayElements(platforms, count);
}