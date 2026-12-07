import type { ArticleModel } from "../models/ArticleModel";
import type { CategoryModel } from "../models/CategoryModel";
import { generateArticle } from "./generateArticle";

type args = {
    qty: number,
    categories: CategoryModel[];
};


export function generateArticles(args: args): ArticleModel[] {
    return Array(args.qty)
        .fill(0)
        .map(_ => generateArticle());
}