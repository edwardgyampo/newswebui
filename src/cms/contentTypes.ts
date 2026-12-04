export const StrapiContentTypes: {
    [key in "Article" | "Tag" | "Home" | "Category" | "Dossier" | "Site"]: {
        type: "single" | "collection",
        singularApiId: string;
        pluralApiId?: string;
    }
} = {
    Article: {
        type: "collection",
        singularApiId: "article",
        pluralApiId: "articles",
    },
    Tag: {
        type: "collection",
        singularApiId: "tag",
        pluralApiId: "tags"
    },
    Home: {
        type: "single",
        singularApiId: "home",
    },
    Category: {
        type: "collection",
        singularApiId: "category",
        pluralApiId: "categories"
    },
    Dossier: {
        type: "collection",
        singularApiId: "dossier",
        pluralApiId: "dossiers"
    },
    Site: {
        type: "single",
        singularApiId: "site"
    }
};

export type ContentType = typeof StrapiContentTypes[keyof typeof StrapiContentTypes];

export type SingularApiId = ((typeof StrapiContentTypes)[keyof typeof StrapiContentTypes])['singularApiId'];

export type PluralApiId = ((typeof StrapiContentTypes)[keyof typeof StrapiContentTypes])['pluralApiId'];