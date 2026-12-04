import { categories } from "../content/collection/Article/model";
import { useFakeRequest } from "./useFakeRequest";

export const useCategories = () => {

    const request = useFakeRequest({
        getData: () => {
            return categories;
        }
    });

    return request;
}