import { useContext } from "react"
import { Checkbox } from "../Checkbox/Checkbox"
import { HorizontalList } from "../HorizontalList/HorizontalList"
import type { IconName } from "../Icon/Icon"
import { MenuOption } from "../MenuOption/MenuOption"
import { ThemeContext, type ColorScheme } from "../Theme/ThemeProvider"
import "./Toolbar.css"


export const Toolbar = () => {
    const themeCtx = useContext(ThemeContext);


    return <div className="Toolbar">
        <div className="Toolbar__container">
            <HorizontalList className="Toolbar__options">

                <MenuOption
                    name="quicksearch"
                    label="Quick Search"
                    buttonProps={{
                        variant: "outlined",
                        "aria-label": "Open quick search panel."
                    }} />

                <Checkbox
                    name="expand"
                    icon={{
                        on: "CloseFullScreen",
                        off: "OpenInFull"
                    }}
                    title={{
                        on: "Switch to a narrower view. Remember to switch back to the narrower view for the best reading experience.",
                        off: "Switch to a wider view. The current view offers the best reading experience.",
                    }} />

                <Checkbox
                    name="monochrome"
                    icon={{
                        on: "Palette",
                        off: "Monochrome"
                    }}
                    title={{
                        on: "Switch to colour mode.",
                        off: "Switch to the classic black & white news experience.",
                    }} />

                <Checkbox
                    name="color-scheme"
                    icon={({
                        light: "DarkMode",
                        dark: "LightMode"
                    } as { [key in "light" | "dark"]: IconName })[themeCtx.colorScheme]}
                    title={({
                        light: "Switch to Dark Mode",
                        dark: "Switch to Light Mode",
                    } as { [key in "light" | "dark"]: string })[themeCtx.colorScheme]}
                    onChange={_ => {
                        const root = document.documentElement;
                        const colorScheme: ColorScheme = themeCtx.colorScheme === "light" ? "dark" : "light";
                        root.dataset.colorScheme = colorScheme;
                        themeCtx.actions?.setColorScheme(colorScheme);
                    }} />

            </HorizontalList>
        </div>
    </div>
}