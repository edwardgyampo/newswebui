import { createContext, useCallback, useEffect, useRef, type PropsWithChildren } from "react";
import { useLocation } from "react-router";
import { categories } from "../../content/collection/Article/model";
import type { Category } from "../../content/collection/Category/model";
import type { DropdownMenuActions } from "../DropdownMenu/DropdownMenu";
import { articles } from "../../content/collection/Article/model";

export const MenuBarContext = createContext<{
    ref: React.RefObject<HTMLDivElement | null>,
    dropdownMenuActionsRef: React.RefObject<DropdownMenuActions | null>
    barsRef: React.RefObject<HTMLButtonElement | null>,
    dropdownMenuRef: React.RefObject<HTMLDivElement | null>,
    categories: Category[],
    actions: {
        activateBars: () => void,
        deactivateBars: () => void,
        toggleBars: () => void,
        close: () => void,
    }
} | null>(null);

export const MenuBarProvider = (props: PropsWithChildren) => {
    const ref = useRef<HTMLDivElement>(null);
    const dropdownMenuActionsRef = useRef<DropdownMenuActions>(null);
    const dropdownMenuRef = useRef<HTMLDivElement>(null);
    const barsRef = useRef<HTMLButtonElement>(null);

    const location = useLocation();

    useEffect(() => {
        const parent = ref.current?.parentElement;
        const stickyElement = ref.current;
        if (!stickyElement || !parent) return;

        position();
        parent.addEventListener("scroll", position);

        function position() {
            if (!stickyElement || !parent) return;
            const isParentScrolled = parent.scrollTop !== 0;
            stickyElement.classList.toggle("MenuBar--sticky", isParentScrolled);
        }

        return () => {
            parent.removeEventListener("scroll", position);
        }
    }, [ref]);

    const close = useCallback(() => {
        deactivateBars();
        dropdownMenuActionsRef.current?.hideDropdownMenu();
    }, [location.pathname, location.search]);

    function activateBars() {
        barsRef.current?.classList.add("Bars--active");
    }

    function deactivateBars() {
        barsRef.current?.classList.remove("Bars--active");
    }

    function toggleBars() {
        const force = barsRef.current?.classList.contains("Bars--active");
        barsRef.current?.classList.toggle("Bars--active", !force);
    }

    return <MenuBarContext.Provider value={{
        ref,
        dropdownMenuActionsRef,
        barsRef,
        dropdownMenuRef,
        categories: categories.filter(category => {
            return articles.some(article => {
                return article.categories.filter(articleCategory => {
                    return articleCategory.name === category.name;
                }).length > 0;
            });
        }),
        actions: {
            activateBars,
            deactivateBars,
            toggleBars,
            close
        }
    }}>
        {props.children}
    </MenuBarContext.Provider>
}