import { MasterDetail, type MasterDetailItem } from "../../../components/MasterDetail";
import { MasterDetailProvider } from "../../../components/MasterDetail/Provider";
import { SearchPageFilter } from "../Filter";
import { SearchPageResultsPanel } from "../ResultsPanel";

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