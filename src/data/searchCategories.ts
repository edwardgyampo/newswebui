import type { CategoryModel } from "../models/CategoryModel";
import { categories } from "./categories";

export const searchCategories = (args: {
    filter: {
        name?: string,
        limit?: number
    }
}): CategoryModel[] => {
    const regExp = new RegExp(`${args.filter.name}`, "i");

    return categories.filter(category => {
        return regExp.test(category.name);
    }).slice(0, args.filter.limit);
}