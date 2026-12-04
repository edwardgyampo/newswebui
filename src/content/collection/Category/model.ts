import { AllCategories, type Article } from "../Article/model";

export type Category = {
    id: number,
    documentId: string,
    name: string;
    articles?: Article[],
    children: Category[]
}

export const searchCategories = (args: {
    filter: {
        name?: string,
        limit?: number
    }
}): Category[] => {
    const regExp = new RegExp(`${args.filter.name}`, "i");

    return AllCategories.filter(category => {
        return regExp.test(category.name);
    }).slice(0, args.filter.limit);
}