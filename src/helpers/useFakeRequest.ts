import { useCallback, useEffect, useRef, useState } from "react";

export type FakeRequestArgs<T> = {
    fail?: boolean,
    error?: Error,
    delay?: number,
    getData: () => T,
};

export type FakeRequestState<T> = {
    error: Error | null,
    data: T | null
};

export const FAKE_REQUEST_DEFAULTS = {
    DELAY_MS: 1000
};

export const useFakeRequest = <T>(initialArgs: FakeRequestArgs<T>) => {
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<T | null>(null);
    const timeoutId = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const latestArgsRef = useRef(initialArgs);
    latestArgsRef.current = initialArgs;

    const refetch = useCallback((args: FakeRequestArgs<T> = latestArgsRef.current) => {
        clearTimeout(timeoutId.current);
        latestArgsRef.current = args;
        setLoading(_ => true);
        setData(_ => null);
        setError(_ => null);

        timeoutId.current = setTimeout(() => {
            setError(_ =>
                Boolean(args.fail)
                    ? args.error || new Error("Fake error message.")
                    : null
            );
            setData(_ =>
                Boolean(args.fail)
                    ? null
                    : args.getData()
            );
            setLoading(_ => false);
            
        }, args.delay || FAKE_REQUEST_DEFAULTS.DELAY_MS);
    }, []);
    
    useEffect(() => {
        refetch();

        return () => {
            clearTimeout(timeoutId.current);
        }
    }, [refetch]);
    
    return {
        error,
        data,
        loading,
        refetch
    };
};