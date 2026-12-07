import { faker } from "@faker-js/faker";
import { categories } from "./categories";
import { tags } from "./tags";
import { dossiers } from "./dossiers";
import { type ArticleModel } from "../models/ArticleModel";
import { generateAvatar } from "./generateAvatar";
import { generateAuthor } from "./generateAuthor";
import { generateCover } from "./generateCover";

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
            author: {
                id: faker.number.int(),
                name: faker.person.fullName(),
                profiles: [
                    {
                        id: faker.number.int(),
                        photo: generateAvatar(),
                        platform: faker.word.noun(),
                        url: faker.internet.url()
                    }
                ]
            },
            media: [generateCover()]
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
                            photo: generateAvatar(),
                            platform: "x",
                            url: faker.internet.url(),
                        }
                    ]
                },
                content: faker.lorem.sentence({ min: 16, max: 24 })
            }
        ],
        content: <>
            {Array(faker.number.int({ min: 2, max: 8 })).fill(0).map(_ => {
                return <p>
                    {faker.lorem.paragraph({ min: 12, max: 16 })}
                </p>
            })}
        </>
    })
}