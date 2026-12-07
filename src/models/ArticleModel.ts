import type { BlocksContent } from "../components/BlocksRenderer";
import type { BioModel } from "./BioModel";
import type { CategoryModel } from "./CategoryModel";
import type { DossierModel } from "./DossierModel";
import { type MediaModel } from "./MediaModel";


export interface ArticleModel {
    id: number,
    documentId: string,
    createdAt: string,
    updatedAt: string,
    publishedAt: string,
    title: string;
    subtitle?: string;
    dossiers: DossierModel[],
    categories: CategoryModel[],
    icon?: MediaModel[],
    slug: string;
    tags: { id: number, name: string }[];
    description: string,
    content: BlocksContent,
    authors: BioModel[],
    cover: {
        author: BioModel,
        media: MediaModel[],
    },
    comments: {
        id: number,
        content: string,
        author: BioModel
    }[]
}