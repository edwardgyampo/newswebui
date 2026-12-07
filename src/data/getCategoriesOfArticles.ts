import { articles } from "./articles";

export const getCategoriesOfArticles = () => {
    return articles.reduce((names: string[], article) => {
        names.push(...article.categories.map(c => c.name));
        return names;
    }, []);
};