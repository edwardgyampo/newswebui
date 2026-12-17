import type { ArticleModel } from "../models/ArticleModel";
import { generateArticle } from "./generateArticle";

type args = {
    qty: number
};


export function generateArticles(args: args): ArticleModel[] {
    return Array(args.qty)
        .fill(0)
        .map(_ => generateArticle());
}