import { faker } from "@faker-js/faker";
import type { CategoryModel } from "../models/CategoryModel";
import { subCategories } from "./subCategories";
import { topCategories } from "./topCategories";

export const structuredCategories = topCategories.map((category): CategoryModel => {
    return {
        ...category,
        children:
            faker.helpers.arrayElements(subCategories, {
                min: 8,
                max: 8
            }).slice(0, 8)
    }
}).slice(0, 8);