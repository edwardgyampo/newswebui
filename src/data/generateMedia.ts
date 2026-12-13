import { faker } from "@faker-js/faker"
import { type ImageSize, type MediaModel } from "../models/MediaModel"
import { createImageUrl } from "../helpers/createCoverImageUrl"
import { createUserImageUrl } from "../helpers/createUserImageUrl"

export function generateMedia(args: {
    type: "avatar" | "general",
    seed: string,
    sizes: {
        thumbnail: ImageSize,
        small: ImageSize,
        medium: ImageSize,
        large: ImageSize
    }
}): MediaModel {
    return {
        alt: faker.lorem.words({ min: 1, max: 3 }),
        caption: faker.lorem.sentence({ min: 2, max: 5 }),
        documentId: faker.database.mongodbObjectId(),
        id: faker.number.int(),
        url: args.type === "avatar"
            ? createUserImageUrl()
            : createImageUrl(args.sizes.large),
        formats: {
            ...args.type === "avatar"
                ? {
                    thumbnail: {
                        url: createUserImageUrl()
                    },
                    small: {
                        url: createUserImageUrl()
                    },
                    medium: {
                        url: createUserImageUrl()
                    },
                    large: {
                        url: createUserImageUrl()
                    },
                }
                : {
                    thumbnail: {
                        url: createImageUrl({
                            seed: args.seed,
                            width: args.sizes.thumbnail.width,
                            height: args.sizes.thumbnail.height
                        })
                    },
                    small: {
                        url: createImageUrl({
                            seed: args.seed,
                            width: args.sizes.small.width,
                            height: args.sizes.small.height
                        })
                    },
                    medium: {
                        url: createImageUrl({
                            seed: args.seed,
                            width: args.sizes.medium.width,
                            height: args.sizes.medium.height
                        })
                    },
                    large: {
                        url: createImageUrl({
                            seed: args.seed,
                            width: args.sizes.large.width,
                            height: args.sizes.large.height
                        })
                    },
                }
        }
    }
}