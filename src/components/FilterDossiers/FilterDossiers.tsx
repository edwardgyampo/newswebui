import { useRef } from "react";
import { searchDossiers } from "../../data/searchDossiers";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { type DossierModel } from "../../models/DossierModel";
import { CheckBoxGrid } from "../CheckboxGrid/CheckboxGrid";
import { ParamOption } from "../ParamOption/ParamOption";
import { SearchProvider } from "../Search/SearchProvider";
import { FilterDossiersInput } from "./FilterDossiersInput";

export const FilterDossiers = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    const searchRequest = useFakeRequest<DossierModel[]>({
        getData: () => {
            return searchDossiers({
                filter: {
                    title: inputRef.current?.value.toLowerCase()
                }
            })
        }
    });


    return <SearchProvider
        searchRequest={searchRequest}
        renderResultsFn={(results: DossierModel[]) => {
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