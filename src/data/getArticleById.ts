import { articles } from "./articles";

export function getArticleById(args: { documentId: string }) {
    return articles.filter(article => {
        return article.documentId === args.documentId;
    })?.[0];
};