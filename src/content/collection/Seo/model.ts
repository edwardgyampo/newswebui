import { faker } from "@faker-js/faker";
import { getSampleMedia, type Media } from "../Media/model";

export type Seo = {
    id: number;
    documentId: string;
    title: string;
    description: string;
    image: Media
}

export const getSampleSeo = (): Seo => {

    return {
        id: faker.number.int(),
        documentId: faker.string.uuid(),
        title: faker.lorem.sentence({ min: 2, max: 15 }),
        description: faker.lorem.sentence({ min: 140, max: 160 }),
        image: getSampleMedia({
            type: "avatar",
            fakeOptions: {
                height: 64,
                width: 64,
                seed: faker.string.uuid()
            }
        })
    }
}