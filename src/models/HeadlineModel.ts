import { type ArticleModel } from "./ArticleModel";

export type HeadlineModel = {
    id: number,
    documentId: string,
    title: string;
    featured: ArticleModel;
    related: ArticleModel
}