import { useEffect, useRef } from "react";
import { ParamOption } from "../ParamOption/ParamOption";
import { SearchProvider } from "../Search/SearchProvider";
import { searchCategories, type Category } from "../../content/collection/Category/model";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { CheckBoxGrid } from "../CheckboxGrid/CheckboxGrid";
import { FilterCategoriesInput } from "./FilterCategoriesInput";

export const FilterCategories = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<Category[]>({
        getData: () => {
            return searchCategories({
                filter: {
                    name: inputRef.current?.value.toLowerCase()
                }
            })
        }
    });

    useEffect(() => {
        console.log("filter categories", searchRequest.loading);
    }, [searchRequest]);

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: Category[]) => {
            return results.map((category, index) =>
                <ParamOption
                    param="categories"
                    name={category.name}
                    label={category.name}
                    key={index} />)
        }}>

        <div className="SearchPageFilter__searchInput">
            <FilterCategoriesInput ref={inputRef} />
        </div>

        <CheckBoxGrid />
    </SearchProvider>
}