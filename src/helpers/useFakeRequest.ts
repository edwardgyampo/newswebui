import { useCallback, useEffect, useRef, useState } from "react";

export type FakeRequestArgs<T> = {
    fail?: boolean,
    delay?: number,
    getData: () => T
};

export type FakeRequestState<T> = {
    error: Error | null,
    data: T | null
}

export const useFakeRequest = <T>(initialArgs: FakeRequestArgs<T>) => {
    const [error, setError] = useState<Error | null>(null);
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<T | null>(null);
    const timeoutId = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const latestArgsRef = useRef(initialArgs);
    latestArgsRef.current = initialArgs;

    const refetch = useCallback((args: FakeRequestArgs<T> = latestArgsRef.current) => {
        clearTimeout(timeoutId.current);
        console.log("should be true");
        setLoading(_ => true);

        timeoutId.current = setTimeout(() => {
            setError(_ =>
                Boolean(args.fail)
                    ? new Error("Fake error message.")
                    : null
            );
            setData(_ =>
                Boolean(args.fail)
                    ? null
                    : args.getData()
            );
            setLoading(_ => false);
        }, args.delay);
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