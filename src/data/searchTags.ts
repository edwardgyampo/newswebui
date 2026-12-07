import type { TagModel } from "../models/TagModel";
import { tags } from "./tags";


export const searchTags = (args: {
    filter: {
        name?: string,
    }
}): TagModel[] => {
    const regExp = new RegExp(`${args.filter.name}`, "i");

    return tags.filter(tag => {
        return regExp.test(tag.name);
    });
}