import { AllCategories, getSampleArticle, type Article } from "../content/collection/Article/model";
import type { Category } from "../content/collection/Category/model";

export type ArticleFilterOptions = {
    categories: string[]
}

export type SearchFnArgs = {
    keywords: string,
    filterOptions?: ArticleFilterOptions
};

export const searchArticle = (args: SearchFnArgs): Promise<Article[]> => {
    const { keywords } = args;

    return new Promise<Article[]>((resolve, _) => {

        setTimeout(() => {
            const n = Math.round((Math.random() * 10) + 1);

            resolve(
                keywords
                    ? Array(n).fill(0).map(_ => getSampleArticle({
                        categories: AllCategories
                    }))
                    : Array(16).fill(0).map(_ => getSampleArticle({
                        categories: AllCategories
                    }))
            );

        }, 1000);
    });
}

export const searchCategories = (args: SearchFnArgs): Promise<Category[]> => {
    const { keywords } = args;

    return new Promise<any[]>((resolve, _) => {

        setTimeout(() => {
            const n = Math.round((Math.random() * 10) + 1);
            resolve(
                keywords
                    ? Array(n).fill(0)
                    : Array(48).fill(0)
            );
        }, 1000);
    });
}

export const searchTags = (args: SearchFnArgs) => {
    const { keywords } = args;

    return new Promise<any[]>((resolve, _) => {

        setTimeout(() => {
            const n = Math.round((Math.random() * 10) + 1);
            resolve(
                keywords
                    ? Array(n).fill(0)
                    : Array(48).fill(0)
            );
        }, 1000);
    });
}

export const searchReadingLists = (args: SearchFnArgs) => {
    const { keywords } = args;

    return new Promise<any[]>((resolve, _) => {

        setTimeout(() => {
            const n = Math.round((Math.random() * 10) + 1);
            resolve(
                keywords
                    ? Array(n).fill(0)
                    : Array(40).fill(0)
            );
        }, 1000);
    });
}