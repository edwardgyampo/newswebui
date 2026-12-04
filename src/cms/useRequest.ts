import type { AxiosRequestConfig } from "axios";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";


export type RequestConfig = AxiosRequestConfig;

export type UseRequestArgs = {
    requestConfig: RequestConfig,
    queryString?: string,
    dependencies: (string | undefined)[]
};


export const useRequest = (args: UseRequestArgs) => {
    const [state, setState] = useState<{
        loading: boolean,
        error: Error | null,
        data: any,
        meta: any
    }>({
        data: null,
        error: null,
        loading: true,
        meta: null
    });


    const run = useCallback(async () => {
        setState(_ => ({ data: null, error: null, loading: true, meta: null }));
        await new Promise((resolve) => setTimeout(() => {
            resolve(true)
        }, 350));

        let axiosResponse: any = null;
        let { url = "" } = args.requestConfig;

        try {
            axiosResponse = await axios.get(`${url}?${args.queryString}`, args.requestConfig)
        }
        catch (error) {
            const e = new Error(`Request failed for ${url}?${args.queryString}`);

            setState(s => ({
                ...s,
                data: null,
                loading: false,
                error: e
            }));

            return e;
        }

        
        setState(s => ({
            ...s,
            data: axiosResponse.data?.data,
            meta: axiosResponse.data?.meta,
            loading: false,
            error: null
        }));
    }, [args.requestConfig, args.queryString]);

    const refetch = () => {
        run();
    };

    useEffect(() => {
        refetch();
    }, [...args.dependencies]);

    return { ...state, refetch };
};