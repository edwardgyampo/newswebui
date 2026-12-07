import type { ArticleModel } from "../models/ArticleModel";
import { articles } from "./articles";

export function searchArticles(args: {
    filter: {
        keywords?: string,
        categories?: string[],
        tags?: string[],
        dossiers?: string[],
        limit?: number
    }
}): ArticleModel[] {
    const matchedFilters: string[] = [];
    let filteredArticles: ArticleModel[] = Array.from(articles);

    if (args.filter.keywords) {
        const regExp = new RegExp(`${args.filter.keywords}`, "i");
        filteredArticles = filteredArticles.filter(article => {
            if (regExp.test(article.title)) {
                matchedFilters.push("keyword");
                return true;
            }
            return false;
        });
    }

    if (args.filter.categories && args.filter.categories.length > 0) {
        const regExps = args.filter.categories.map(name => {
            return new RegExp(`${name}`, "i")
        });

        filteredArticles = filteredArticles.filter(article => {
            return article.categories.some(category => {
                return regExps.some(regeExp => {
                    return regeExp.test(category.name);
                });
            });
        })
    }

    if (args.filter.dossiers && args.filter.dossiers.length > 0) {
        const regExps = args.filter.dossiers.map(name => {
            return new RegExp(`${name}`, "i")
        });

        filteredArticles = filteredArticles.filter(article => {
            return article.dossiers.some(dossier => {
                return regExps.some(regeExp => {
                    return regeExp.test(dossier.title);
                });
            });
        })
    }

    if (args.filter.tags && args.filter.tags.length > 0) {
        const regExps = args.filter.tags.map(name => {
            return new RegExp(`${name}`, "i")
        });

        filteredArticles = filteredArticles.filter(article => {
            return article.tags.some(tag => {
                return regExps.some(regeExp => {
                    return regeExp.test(tag.name);
                });
            });
        })
    }

    return filteredArticles.slice(0, args.filter.limit);
}