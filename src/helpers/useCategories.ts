import { categories } from "../content/collection/Article/model";
import { useFakeRequest } from "./useFakeRequest";

export const useCategories = () => {

    const request = useFakeRequest({
        delay: 100,
        getData: () => categories
    });

    return request;
}