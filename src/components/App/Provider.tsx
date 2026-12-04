import { createContext, type PropsWithChildren } from "react";
import { getSite, type Site } from "../../content/single/Site/model";
import { useFakeRequest } from "../../helpers/useFakeRequest";

export const AppContext = createContext<{
    siteRequest: ReturnType<typeof useFakeRequest<Site>> | null
}>({
    siteRequest: null
});

export const AppProvider = (props: PropsWithChildren) => {
    const siteRequest = useFakeRequest<Site>({
        getData: () => {
            return getSite();
        },
        delay: 200
    });

    return <AppContext.Provider
        value={{ siteRequest: siteRequest }}>

        {props.children}

    </AppContext.Provider>
}