import { useContext, useEffect, type ComponentProps, type RefObject } from "react";
import { SearchContext } from "../../../components/Search/Provider";
import { SearchInput } from "../../../components/SearchInput";
import { searchDossiers } from "../../../content/collection/Dossier/model";

export let timeout_searchKeyword: number = -1;

export function FilterDossiersInput(props: ComponentProps<"input">) {
    const searchCtx = useContext(SearchContext);

    useEffect(() => {
        const inputRef = props.ref as RefObject<HTMLInputElement | null>;

        searchCtx?.searchRequest?.refetch({
            getData: () => {
                return searchDossiers({
                    filter: {
                        title: inputRef.current?.value.toLowerCase()
                    }
                });
            }
        })
    }, [props.ref]);

    return <SearchInput
        searchRequest={searchCtx?.searchRequest}
        placeholder="Dossier title"
        ref={props.ref}
        onChange={e => {
            clearTimeout(timeout_searchKeyword);
            timeout_searchKeyword = setTimeout(() => {
                searchCtx?.searchRequest?.refetch({
                    getData: () => {
                        return searchDossiers({
                            filter: {
                                title: e.target.value.toLowerCase()
                            }
                        })
                    }
                });
            }, 800);
        }} />;
}
