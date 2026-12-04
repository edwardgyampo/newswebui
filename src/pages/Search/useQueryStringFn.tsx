import { populate } from "../../cms/queryString";
import type { QueryStringFn } from "../../components/Search/Provider";
import { useSelectParam } from "../../helpers/useSelectParams";


export const useQueryStringFn = (): QueryStringFn => {
    const { selectedValues: selectedCategories } = useSelectParam({ name: "categories" });
    const { selectedValues: selectedTags } = useSelectParam({ name: "tags" });
    const { selectedValues: selectedDossiers } = useSelectParam({ name: "dossiers" });
    const { selectedValues: selectedPages } = useSelectParam({ name: "page" });
    const { selectedValues: selectedKeywords } = useSelectParam({ name: "keywords" });

    const paginationPageSize = 24;

    return () => [
        [
            `filters[title][$containsi]=${selectedKeywords[0] || ""}`,
            selectedCategories.map((category, i) => {
                return `filters[$or][0][categories][name][$containsi][${i}]=${category}`;
            }).join("&"),
            selectedTags.map((tag, i) => {
                return `filters[$or][1][tags][name][$containsi][${i}]=${tag}`;
            }).join("&"),
            selectedDossiers.map((dossier, i) => {
                return `filters[$or][2][dossiers][title][$containsi][${i}]=${dossier}`;
            }).join("&")
        ].filter(str => str).join("&"),
        populate([
            "categories",
            "icon",
            "tags",
            "cover.media"
        ]),
        `pagination[pageSize]=${paginationPageSize}`,
        selectedPages.length > 0 && `pagination[page]=${selectedPages[0]}`
        
    ].filter(str => str).join("&");
};
