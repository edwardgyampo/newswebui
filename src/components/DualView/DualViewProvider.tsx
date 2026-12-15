import { createContext, useCallback, useRef, type PropsWithChildren, type RefObject } from "react";

export const DualViewContext = createContext<{
    ref: RefObject<HTMLDivElement | null>,
    actions: {
        setState: (value: "master" | "detail") => void
    }
} | null>(null);


export const DualViewProvider = ({ children }: PropsWithChildren) => {
    const ref = useRef<HTMLDivElement>(null);

    const selectView = useCallback((value: "master" | "detail") => {
        if (!ref.current) return;
        const element = ref.current;
        const master = value === "master";
        const detail = value === "detail";
        element.classList.toggle(`DualView--master`, master);
        element.classList.toggle(`DualView--detail`, detail);
    }, [ref.current]);

    return <DualViewContext.Provider value={{
        ref: ref,
        actions: {
            setState: selectView
        }
    }}>
        {children}
    </DualViewContext.Provider>
}