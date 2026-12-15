import { DualView, type DualViewItem } from "../../components/DualView";
import { DualViewProvider } from "../../components/DualView/DualViewProvider";
import { Page } from "../../components/Page/Page";
import { SearchPageFilter } from "../../components/SearchPageFilter";
import { SearchPageResultsPanel } from "../../components/SearchPageResultsPanel";
import "./SearchPage.css";


export const SearchPage = () => {

    const items: DualViewItem[] = [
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
    
    return <Page className="SearchPage">

        <DualViewProvider>
            <DualView
                id="SearchPage"
                className="SearchPage"
                backButtonLabel="done filtering"
                items={items}>
    
                <SearchPageResultsPanel />
    
            </DualView>
        </DualViewProvider>
        
    </Page>
}