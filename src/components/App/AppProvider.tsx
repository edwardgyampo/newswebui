import { createContext, type PropsWithChildren } from "react";
import { site } from "../../data/site";
import { useFakeRequest } from "../../helpers/useFakeRequest";
import { type SiteModel } from "../../models/SiteModel";

export const AppContext = createContext<{
    siteRequest: ReturnType<typeof useFakeRequest<SiteModel>> | null
}>({
    siteRequest: null
});

export const AppProvider = (props: PropsWithChildren) => {
    const siteRequest = useFakeRequest<SiteModel>({
        getData: () => {
            return site;
        }
    });

    return <AppContext.Provider
        value={{ siteRequest: siteRequest }}>

        {props.children}

    </AppContext.Provider>
}