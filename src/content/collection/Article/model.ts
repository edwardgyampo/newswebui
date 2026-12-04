import { faker } from "@faker-js/faker";
import type { BlocksContent } from "../../../components/BlocksRenderer";
import type { Bio } from "../Bio/model";
import type { Category } from "../Category/model";
import type { Dossier } from "../Dossier/model";
import { getSampleAvatar, getSampleMedia, type Media } from "../Media/model";
import type { Tag } from "../Tag/model";


export const AllCategories: Category[] =
    faker.helpers.uniqueArray(faker.word.noun, 16).map((name) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            name: name,
            children: []
        }
    });

const splitIndex = 8;

export const topCategories = AllCategories.slice(0, splitIndex);

export const subCategories = AllCategories.slice(splitIndex);

export const categories = topCategories.map((category): Category => {
    return {
        ...category,
        children:
            faker.helpers.arrayElements(subCategories, {
                min: 8,
                max: 8
            }).slice(0, 8)
    }
}).slice(0, 8);


export interface Article {
    id: number,
    documentId: string,
    createdAt: string,
    updatedAt: string,
    publishedAt: string,
    title: string;
    subtitle?: string;
    dossiers: Dossier[],
    categories: Category[],
    icon?: Media[],
    slug: string;
    tags: { id: number, name: string }[];
    description: string,
    content: BlocksContent,
    authors: Bio[],
    cover: {
        author: Bio,
        media: Media[],
    },
    comments: {
        id: number,
        content: string,
        author: Bio
    }[]
}

export function getArticle(args: { documentId: string }) {
    return articles.filter(article => {
        return article.documentId === args.documentId;
    })?.[0];
};

export function searchArticles(args: {
    filter: {
        keywords?: string,
        categories?: string[],
        tags?: string[],
        dossiers?: string[],
        limit?: number
    }
}): Article[] {
    const matchedFilters: string[] = [];
    let filteredArticles: Article[] = articles;

    if (args.filter.keywords) {
        const regExp = new RegExp(`${args.filter.keywords}`, "i");
        filteredArticles = filteredArticles.filter(article => {
            if (regExp.test(article.title) || regExp.test(article.description)) {
                matchedFilters.push("keyword");
                return true;
            }
            return false;
        });

        console.log({ afterkeywords: filteredArticles});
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

        console.log({ filteredByCategories: filteredArticles});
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
        console.log({ filteredByDossiers: filteredArticles});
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

export function getSampleArticles(args: { qty: number, categories: Category[] }): Article[] {
    return Array(args.qty)
        .fill(0)
        .map(_ => getSampleArticle());
}

export const AllDossiers: Dossier[] =
    faker.helpers.uniqueArray(faker.lorem.sentence, 12).map((title) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            title: title
        }
    });

export const AllTags: Tag[] =
    faker.helpers.uniqueArray(faker.word.noun, 12).map((name) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            name: name
        }
    });


export function getSampleArticle(): Article {
    const title = faker.lorem.sentence({ min: 2, max: 12 });

    const date = faker.date.past();

    return ({
        documentId: faker.database.mongodbObjectId(),
        id: faker.number.int(),
        categories: faker.helpers.arrayElements(AllCategories, {
            min: 1,
            max: 3
        }),
        tags: faker.helpers.arrayElements(AllTags, { min: 1, max: 4 }),
        dossiers: faker.helpers.arrayElements(AllDossiers, {
            min: 1,
            max: 3
        }),
        publishedAt: date.toDateString(),
        createdAt: date.toDateString(),
        updatedAt: date.toDateString(),
        title: title,
        slug: faker.helpers.slugify(title),
        icon: [getSampleMedia({
            type: "general",
            fakeOptions: {
                seed: faker.database.mongodbObjectId(),
                width: 96,
                height: 96
            }
        })],
        subtitle: faker.lorem.words({ min: 2, max: 4 }),
        description: faker.lorem.paragraph({ min: 3, max: 6 }),
        authors: [getSampleAuthor()],
        cover: {
            author: {
                id: faker.number.int(),
                name: faker.person.fullName(),
                profiles: [
                    {
                        id: faker.number.int(),
                        photo: getSampleAvatar(),
                        platform: faker.word.noun(),
                        url: faker.internet.url()
                    }
                ]
            },
            media: [getSampleMedia({
                type: "general",
                fakeOptions: {
                    seed: faker.database.mongodbObjectId(),
                    width: 1600,
                    height: 1600
                }
            })]
        },
        comments: [
            {
                id: faker.number.int(),
                author: {
                    id: faker.number.int(),
                    name: faker.person.fullName(),
                    profiles: [
                        {
                            id: faker.number.int(),
                            photo: getSampleAvatar(),
                            platform: "x",
                            url: faker.internet.url(),
                        }
                    ]
                },
                content: faker.lorem.sentence({ min: 16, max: 24 })
            }
        ],
        content: faker.lorem.paragraph({ min: 12, max: 16 }),
    })
}

export function getSampleAuthor() {
    return {
        id: faker.number.int(),
        name: faker.person.fullName(),
        profiles: [
            {
                id: faker.number.int(),
                photo: getSampleAvatar(),
                platform: faker.word.noun(),
                url: faker.internet.url()
            }
        ]
    }
}
export const articles: Article[] = getSampleArticles({ qty: 24, categories: AllCategories }); export const getArticlesCategories = () => articles.reduce((names: string[], article) => {
    names.push(...article.categories.map(c => c.name));
    return names;
}, []);

