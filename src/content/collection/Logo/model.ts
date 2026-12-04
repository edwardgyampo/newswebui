import { faker } from "@faker-js/faker"
import { getSampleMedia, type Media } from "../Media/model"

export type Logo = {
    light: Media,
    dark: Media
}

export const getSampleLogo = (): Logo => {
    return {
        light: getSampleMedia({
            type: "avatar",
            fakeOptions: {
                height: 128,
                width: 128,
                seed: faker.string.uuid()
            }
        }),
        dark: getSampleMedia({
            type: "avatar",
            fakeOptions: {
                height: 128,
                width: 128,
                seed: faker.string.uuid()
            }
        })
    }
}