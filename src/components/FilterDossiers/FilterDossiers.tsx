import { useEffect, useRef } from "react";
import { ParamOption } from "../ParamOption/ParamOption";
import { SearchProvider } from "../Search/SearchProvider";
import { searchDossiers, type Dossier } from "../../content/collection/Dossier/model";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { CheckBoxGrid } from "../CheckboxGrid/CheckboxGrid";
import { FilterDossiersInput } from "./FilterDossiersInput";

export const FilterDossiers = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<Dossier[]>({
        getData: () => {
            return searchDossiers({
                filter: {
                    title: inputRef.current?.value.toLowerCase()
                }
            })
        }
    });

    useEffect(() => {
        console.log("filter dossiers", searchRequest);
    }, [searchRequest]);

    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: Dossier[]) => {
            return results.map((dossier, index) =>
                <ParamOption
                    name={dossier.title}
                    label={dossier.title}
                    param="dossiers"
                    key={index} />)
        }}>

        <div className="SearchPageFilter__searchInput">
            <FilterDossiersInput
                ref={inputRef} />
        </div>

        <CheckBoxGrid className="DossierCheckboxGrid" />

    </SearchProvider>
}