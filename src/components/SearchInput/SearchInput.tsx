import { useContext, type ComponentProps } from "react";
import { Search } from "../../assets/SvgIcons";
import { classNameFromList } from "../../helpers/classNameFromList";
import type { useFakeRequest } from "../../helpers/useFakeRequest";
import { CircularProgress } from "../CircularProgress/CircularProgress";
import { SearchContext } from "../Search/SearchProvider";
import "./SearchInput.css";


export type InputProps = ComponentProps<"input"> & {
    searchRequest?: ReturnType<typeof useFakeRequest>
};

export const SearchInput = (props: InputProps) => {
    const searchContext = useContext(SearchContext);

    return <div
        className={classNameFromList([
            props.className,
            "SearchInput"
        ])}>
        <input
            ref={props.ref}
            defaultValue={props.defaultValue}
            onChange={props.onChange}
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    e.currentTarget.blur();
                }
            }}
            placeholder={props.placeholder || "Type here to search"}
            name="keyword"
            type="search"
            autoComplete="off"
            className="SearchInput__input" />

        <div className="SearchInput__clearButton">
            {searchContext?.searchRequest?.loading
                ? <CircularProgress />
                : Search}
        </div>
    </div>
}