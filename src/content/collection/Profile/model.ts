import { faker } from "@faker-js/faker";
import { getSampleMedia, type Media } from "../Media/model";

export interface Profile {
    id: number;
    platform: string;
    url: string;
    photo: Media;
}

export const getSampleProfiles = (args: {
    qty: number
}): Profile[] => {

    return Array(args.qty)
        .fill(0).map(_ => getSampleProfile());
}

export const getSampleProfile = (): Profile => {
    const platform = faker.word.noun();

    return {
        id: faker.number.int(),
        photo: getSampleMedia({
            type: "avatar",
            fakeOptions: {
                height: 128,
                width: 128,
                seed: faker.string.uuid()
            }
        }),
        platform: platform,
        url: `https://www.${platform}.com`
    }
}