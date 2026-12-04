import { Children, useEffect, useState, type PropsWithChildren } from "react";

export const StaggeredRender = ({ children, delay }: PropsWithChildren<{ delay: number }>) => {
    const items =  Children.toArray(children);
    const [visibleCount, setVisibleCount] = useState(1);

    useEffect(() => {
        if (visibleCount >= items.length) return;

        const timeoutId = setTimeout(() => {
            setVisibleCount(s => s + 1);
        }, delay);

        return () => clearTimeout(timeoutId);

    }, [items.length, delay, visibleCount])

    return <>
        {items.slice(0, visibleCount)}
    </>
}