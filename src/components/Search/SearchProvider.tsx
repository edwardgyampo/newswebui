import { createContext, type PropsWithChildren, type ReactElement } from "react";
import type { useFakeRequest } from "../../helpers/useFakeRequest";

export type QueryStringFn = (args: { keywords: string; }) => string;

export type RenderResultsFn = (results: any[]) => ReactElement[];

export const SearchContext = createContext<{
    resultsRendered: ReactElement[];
    searchRequest: ReturnType<typeof useFakeRequest<any>>
} | null>(null);

export type SearchProviderType = PropsWithChildren & {
    renderResultsFn: RenderResultsFn;
    searchRequest: ReturnType<typeof useFakeRequest<any>>
};

export function SearchProvider({ children, searchRequest, renderResultsFn }: SearchProviderType) {
    const resultsRendered = renderResultsFn(searchRequest?.data || []);

    return <SearchContext.Provider
        value={{ searchRequest, resultsRendered }}>

        {children}

    </SearchContext.Provider>;
};