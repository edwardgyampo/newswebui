import { faker } from "@faker-js/faker";
import { type ArticleModel } from "../models/ArticleModel";
import { categories } from "./categories";
import { dossiers } from "./dossiers";
import { generateAuthor } from "./generateAuthor";
import { generateAvatar } from "./generateAvatar";
import { generateCover } from "./generateCover";
import { tags } from "./tags";

export function generateArticle(): ArticleModel {
    const title = faker.lorem.sentence({ min: 2, max: 12 });

    const date = faker.date.past();

    return ({
        documentId: faker.database.mongodbObjectId(),
        id: faker.number.int(),
        categories: faker.helpers.arrayElements(categories, {
            min: 1,
            max: 6
        }),
        tags: faker.helpers.arrayElements(tags, { min: 1, max: 4 }),
        dossiers: faker.helpers.arrayElements(dossiers, {
            min: 1,
            max: 6
        }),
        publishedAt: date.toDateString(),
        createdAt: date.toDateString(),
        updatedAt: date.toDateString(),
        title: title,
        slug: faker.helpers.slugify(title),
        icon: [generateAvatar()],
        subtitle: faker.lorem.words({ min: 2, max: 4 }),
        description: faker.lorem.paragraph({ min: 3, max: 6 }),
        authors: [generateAuthor()],
        cover: {
            author: generateAuthor(),
            media: [generateCover()]
        },
        comments: [
            {
                id: faker.number.int(),
                author: generateAuthor(),
                content: faker.lorem.sentence({ min: 16, max: 24 })
            }
        ],
        content: <>
            {Array(faker.number.int({ min: 2, max: 8 })).fill(0).map(_ => {
                return <p key={faker.database.mongodbObjectId()}>
                    {faker.lorem.paragraph({ min: 12, max: 16 })}
                </p>
            })}
        </>
    })
}