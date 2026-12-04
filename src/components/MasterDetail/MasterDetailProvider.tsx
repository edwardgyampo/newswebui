import { createContext, useCallback, useRef, type PropsWithChildren, type RefObject } from "react";

export const MasterDetailContext = createContext<{
    ref: RefObject<HTMLDivElement | null>,
    actions: {
        setState: (value: "master" | "detail") => void
    }
} | null>(null);


export const MasterDetailProvider = ({ children }: PropsWithChildren) => {
    const ref = useRef<HTMLDivElement>(null);

    const setState = useCallback((value: "master" | "detail") => {
        if (!ref.current) return;
        ref.current.classList.toggle("MasterDetail--master", value === "master");
        ref.current.classList.toggle("MasterDetail--detail", value === "detail");
    }, [ref.current]);


    return <MasterDetailContext.Provider value={{
        ref: ref,
        actions: {
            setState
        }
    }}>
        {children}
    </MasterDetailContext.Provider>
}