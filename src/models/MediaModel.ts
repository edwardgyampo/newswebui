export type MediaModel = {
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

export type ImageSize = {
    width: number;
    height: number;
};

export type SampleImageUrlArgs = {
    seed?: string,
    width: number;
    height: number;
}