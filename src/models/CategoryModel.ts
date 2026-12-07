import { type ArticleModel } from "./ArticleModel";

export type CategoryModel = {
    id: number,
    documentId: string,
    name: string;
    articles?: ArticleModel[],
    children: CategoryModel[]
}