import { FilterCategories } from "../FilterCategories/FilterCategories";
import { FilterDossiers } from "../FilterDossiers/FilterDossiers";
import { FilterTags } from "../FilterTags/FilterTags";
import { DualView, type DualViewItem } from "../DualView/DualView";
import { DualViewProvider } from "../DualView/DualViewProvider";
import "./SearchPageFilter.css";

export const SearchPageFilter = () => {

    const items: DualViewItem[] = [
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

    return <DualViewProvider >

        <DualView
            id="SearchPageFilter"
            className="SearchPageFilter"
            backButtonLabel="back to filters"
            items={items} />

    </DualViewProvider>
}