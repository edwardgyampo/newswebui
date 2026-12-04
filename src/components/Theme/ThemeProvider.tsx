import { createContext, useEffect, useState, type Dispatch, type PropsWithChildren, type SetStateAction } from "react";
import { getDarkColorSchemeMediaQueryList, isDarkColorScheme } from "../../helpers/colorScheme";
import { Favicon } from "../Favicon/Favicon";
import "./Theme.css";

export type ColorScheme = "light" | "dark";

export const ThemeContext = createContext<{
    colorScheme: ColorScheme,
    actions?: {
        setColorScheme: Dispatch<SetStateAction<ColorScheme>>
    }
}>({
    colorScheme: isDarkColorScheme() ? "dark" : "light"
});


export const ThemeProvider = (props: PropsWithChildren) => {
    const [colorScheme, setColorScheme] = useState<ColorScheme>(isDarkColorScheme() ? "dark" : "light");


    useEffect(() => {
        const darkModeMediaQueryList = getDarkColorSchemeMediaQueryList();

        const onChangeDarkModeQueryList =
            (e: MediaQueryListEvent) => {
                const root = document.documentElement;
                root.dataset.colorScheme = undefined;

                const scheme = e.matches ? "dark" : "light";
                setColorScheme(_ => scheme);
            };

        darkModeMediaQueryList.addEventListener(
            "change",
            onChangeDarkModeQueryList
        );

        return () => {
            darkModeMediaQueryList.removeEventListener(
                "change",
                onChangeDarkModeQueryList
            );
        }
    }, []);



    return <ThemeContext.Provider value={{
        colorScheme,
        actions: {
            setColorScheme
        }
    }}>
        <Favicon />

        {props.children}
    </ThemeContext.Provider>;
}
