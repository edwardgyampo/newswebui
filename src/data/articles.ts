import { type ArticleModel } from "../models/ArticleModel";
import { categories } from "./categories";
import { generateArticles } from "./generateArticles";

export const articles: ArticleModel[] = generateArticles({
    qty: 72,
    categories: categories
});