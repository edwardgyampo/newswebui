import { MasterDetail, type MasterDetailItem } from "../../../components/MasterDetail";
import { MasterDetailProvider } from "../../../components/MasterDetail/Provider";
import { SearchPageFilterCategories } from "../FilterCategories";
import { SearchPageFilterDossiers } from "../FilterDossiers";
import { SearchPageFilterTags } from "../FilterTags";
import "./index.css";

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
                children: <SearchPageFilterCategories />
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
                children: <SearchPageFilterTags />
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
                children: <SearchPageFilterDossiers />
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