import { structuredCategories } from "../data/structuredCategories";
import { useFakeRequest } from "./useFakeRequest";

export const useCategories = () => {

    const request = useFakeRequest({
        getData: () => {
            return structuredCategories;
        }
    });

    return request;
}