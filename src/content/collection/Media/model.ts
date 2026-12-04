import { faker } from "@faker-js/faker";
import { getSampleUserImageUrl } from "../User/model";
import { CMS_URL } from "../../../cms/server";

export type Media = {
    id: number;
    documentId: string;
    alt: string;
    caption: string;
    url: string;
    formats?: {
        small: MediaFormat,
        large: MediaFormat,
        medium: MediaFormat,
        thumbnail: MediaFormat
    }
};

export type MediaFormat = Partial<{
    ext: string;
    url: string;
    hash: string;
    mime: string;
    name: string;
    path: string | null,
    size: number;
    width: number;
    height: number;
    sizeInBytes: number;
}>;

export function getSampleMedia(args: {
    type: "avatar" | "general",
    fakeOptions: {
        seed: string,
        width: number,
        height: number
    }
}): Media {
    return {
        alt: faker.lorem.words({ min: 1, max: 3 }),
        caption: faker.lorem.words({ min: 2, max: 5 }),
        documentId: faker.database.mongodbObjectId(),
        id: faker.number.int(),
        url: args.type === "avatar"
            ? getSampleUserImageUrl()
            : getSampleImageUrl({ fakeOptions: args.fakeOptions }),
        formats: {
            ...args.type === "avatar"
                ? {
                    thumbnail: {
                        url: getSampleUserImageUrl()
                    },
                    small: {
                        url: getSampleUserImageUrl()
                    },
                    medium: {
                        url: getSampleUserImageUrl()
                    },
                    large: {
                        url: getSampleUserImageUrl()
                    },
                }
                : {
                    thumbnail: {
                        url: getSampleImageUrl({
                            fakeOptions: args.fakeOptions
                        })
                    },
                    small: {
                        url: getSampleImageUrl({
                            fakeOptions: args.fakeOptions
                        })
                    },
                    medium: {
                        url: getSampleImageUrl({
                            fakeOptions: args.fakeOptions
                        })
                    },
                    large: {
                        url: getSampleImageUrl({
                            fakeOptions: args.fakeOptions
                        })
                    },
                }
        }
    }
}

export function getSampleAvatar() {
    return getSampleMedia({
        type: "avatar",
        fakeOptions: {
            seed: faker.database.mongodbObjectId(),
            width: 48,
            height: 48
        }
    });
}

export type SampleImageUrlArgs = {
    fakeOptions?: {
        seed?: string,
        width: number;
        height: number;
    }
}

export function getSampleImageUrl(args: SampleImageUrlArgs) {
    const baseUrl = "https://picsum.photos";
    const seed = args.fakeOptions?.seed;
    const w = args.fakeOptions?.width;
    const h = args.fakeOptions?.height;

    return `${baseUrl}/seed/${seed}/${w}/${h}`
}

export function getAbsoluteImageUrl({ url }: { url?: string; }): string | undefined {
    if (!url) return undefined;

    try {
        new URL(url);
        return url;
    } catch {
        return `${CMS_URL.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
    }
}
