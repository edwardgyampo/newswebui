import { type MediaModel } from "./MediaModel";

export type SeoModel = {
    id: number;
    documentId: string;
    title: string;
    description: string;
    image: MediaModel
}