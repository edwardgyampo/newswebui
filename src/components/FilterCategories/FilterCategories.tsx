import { useRef } from "react";
import { searchCategories } from "../../data/searchCategories";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { type CategoryModel } from "../../models/CategoryModel";
import { CheckBoxGrid } from "../CheckboxGrid/CheckboxGrid";
import { ParamOption } from "../ParamOption/ParamOption";
import { SearchProvider } from "../Search/SearchProvider";
import { FilterCategoriesInput } from "./FilterCategoriesInput";

export const FilterCategories = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<CategoryModel[]>({
        getData: () => {
            return searchCategories({
                filter: {
                    name: inputRef.current?.value.toLowerCase()
                }
            })
        }
    });
    

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: CategoryModel[]) => {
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