import { useEffect, useRef } from "react";
import { ParamOption } from "../../../components/ParamOption";
import { SearchProvider } from "../../../components/Search/Provider";
import { searchTags, type Tag } from "../../../content/collection/Tag/model";
import { useFakeRequest } from "../../../helpers/useFakeRequest";
import { CheckBoxGrid } from "../FilterCheckboxGrid";
import { FilterTagsInput } from "./Input";

export const SearchPageFilterTags = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<Tag[]>({
        getData: () => {
            return searchTags({
                filter: {
                    name: inputRef.current?.value.toLowerCase()
                }
            })
        },
        delay: 200
    });

    useEffect(() => {
        console.log("filter tags", searchRequest);
    }, [searchRequest.loading]);

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: Tag[]) => {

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