import { MasterDetail, type MasterDetailItem } from "../MasterDetail/MasterDetail";
import { MasterDetailProvider } from "../MasterDetail/MasterDetailProvider";
import { FilterCategories } from "../FilterCategories/FilterCategories";
import { FilterDossiers } from "../FilterDossiers/FilterDossiers";
import { FilterTags } from "../FilterTags/FilterTags";
import "./SearchPageFilter.css";

export const SearchPageFilter = () => {
    
    const items: MasterDetailItem[] = [
        {
            label: "Categories",
            option: {
                trigger: "click",
                name: "categories",
                label: "categories",
                buttonProps: { startIcon: "Category" }
            },
            slide: {
                name: "categories",
                children: <FilterCategories />
            }
        },
        {
            label: "Tags",
            option: {
                trigger: "click",
                name: "tags",
                label: "Tags",
                buttonProps: { startIcon: "Tag" }
            },
            slide: {
                name: "tags",
                children: <FilterTags />
            }
        },
        {
            label: "Dossiers",
            option: {
                trigger: "click",
                name: "dossiers",
                label: "dossiers",
                buttonProps: { startIcon: "CollectionsBookmark" }
            },
            slide: {
                name: "dossiers",
                children: <FilterDossiers />
            }
        },
    ];

    return <MasterDetailProvider >
        <MasterDetail
            className="SearchPageFilter"
            backButtonLabel="back to filters"
            items={items} />
    </MasterDetailProvider>
}