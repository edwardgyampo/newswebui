import { MasterDetail, type MasterDetailItem } from "../MasterDetail/MasterDetail";
import { MasterDetailProvider } from "../MasterDetail/MasterDetailProvider";
import { SearchPageFilter } from "../SearchPageFilter/SearchPageFilter";
import { SearchPageResultsPanel } from "../SearchPageResultsPanel/SearchPageResultsPanel";

export const SearchPageMasterDetail = () => {

    const items: MasterDetailItem[] = [
        {
            label: "filter articles",
            option: {
                trigger: "click",
                name: "filter",
                label: "filter articles",
                buttonProps: {
                    endIcon: "Filter",
                }
            },
            slide: {
                name: "filter",
                children: <SearchPageFilter />
            }
        },
    ];

    return <MasterDetailProvider>
        <MasterDetail
            className="SearchPageMasterDetail"
            backButtonLabel="done filtering"
            items={items}>

            <SearchPageResultsPanel />

        </MasterDetail>
    </MasterDetailProvider>
}