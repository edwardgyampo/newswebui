import { AllTags } from "../Article/model";

export type Tag = {
    id: number,
    documentId: string,
    name: string;
}

export const searchTags = (args: {
    filter: {
        name?: string,
    }
}): Tag[] => {
    const regExp = new RegExp(`${args.filter.name}`, "i");

    return AllTags.filter(tag => {
        return regExp.test(tag.name);
    });
}