import { useRef } from "react";
import { searchTags } from "../../data/searchTags";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { type TagModel } from "../../models/TagModel";
import { CheckBoxGrid } from "../CheckboxGrid/CheckboxGrid";
import { ParamOption } from "../ParamOption/ParamOption";
import { SearchProvider } from "../Search/SearchProvider";
import { FilterTagsInput } from "./FilterTagsInput";

export const FilterTags = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<TagModel[]>({
        getData: () => {
            return searchTags({
                filter: {
                    name: inputRef.current?.value.toLowerCase()
                }
            })
        }
    });


    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: TagModel[]) => {

            return results.map((tag, index) =>
                <ParamOption
                    param="tags"
                    name={tag.name}
                    label={`#${tag.name?.toLowerCase()}`}
                    key={index} />)
        }}>

        <div className="SearchPageFilter__searchInput">
            <FilterTagsInput ref={inputRef} />
        </div>

        <CheckBoxGrid />

    </SearchProvider >
}