import { type ArticleModel } from "../models/ArticleModel";
import { generateArticles } from "./generateArticles";

export const articles: ArticleModel[] = generateArticles({
    qty: 72
});