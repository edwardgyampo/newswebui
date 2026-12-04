import { faker } from "@faker-js/faker"
import { useContext, useMemo } from "react"
import { useNavigate } from "react-router"
import { getAbsoluteImageUrl } from "../../content/collection/Media/model"
import { AppContext } from "../App/Provider"
import { Bars } from "../Bars"
import { DropdownMenu } from "../DropdownMenu"
import { HorizontalList } from "../HorizontalList"
import { Link } from "../Link"
import { Loading } from "../Loading"
import { MenuProvider } from "../Menu/Provider"
import { MenuOption } from "../MenuOption"
import { ThemeContext } from "../Theme/Provider"
import { View } from "../View"
import "./index.css"
import { MenuBarContext } from "./Provider"

let timeout_mouseEnter: number = NaN;

export const MenuBar = () => {
    const { colorScheme } = useContext(ThemeContext);
    const { siteRequest } = useContext(AppContext);
    const menuBarCtx = useContext(MenuBarContext);
    const navigate = useNavigate();

    return <View
        as="nav"
        ref={menuBarCtx?.ref}
        className="MenuBar"
        onMouseEnter={() => clearTimeout(timeout_mouseEnter)}
        onMouseLeave={function closeMenuBar() {
            // timeout_mouseEnter = setTimeout(() => {
            //     menuBarCtx?.actions.close();
            // }, 250);
        }}>
        <MenuProvider defaultOption={menuBarCtx?.categories?.[0]?.name}>
            <div className="MenuBar__container">
                <div className="MenuBar__quickTools">
                    <div className="MenuBar__logoContainer"
                        onClick={() => {
                            menuBarCtx?.actions.close();
                            navigate("/");
                        }}>
                        {<img
                            title="Go to Home Page"
                            alt="Go to Home Page"
                            src={siteRequest?.data?.logo
                                ? getAbsoluteImageUrl({ url: (siteRequest?.data?.logo[colorScheme === "light" ? "dark" : "light"].url) })
                                : (colorScheme === "light" ? "/logo-dark.svg" : "/logo-light.svg")
                            } />}
                    </div>
                </div>

                <HorizontalList className="MenuBar__optionsContainer">

                    {!menuBarCtx?.categories && <Loading />}

                    {menuBarCtx?.categories && <>
                        <Link
                            to={"/search?categories="}
                            label={"all news".toUpperCase()} />

                        {menuBarCtx?.categories?.slice(0, 8).map(category => {
                            return <MenuOption
                                key={faker.string.uuid()}
                                name={category.name.toLowerCase()}
                                label={category.name}
                                buttonProps={{ variant: "outlined" }}
                                aria-label={`Select "${category.name}" category`}
                                onClick={(_, state) => {
                                    const dropdown = menuBarCtx?.dropdownMenuRef.current;
                                    const isActiveDropdown = dropdown?.matches(".DropdownMenu--active");

                                    if (isActiveDropdown && state?.isActive) {
                                        menuBarCtx?.actions.deactivateBars();
                                        menuBarCtx?.dropdownMenuActionsRef.current?.hideDropdownMenu();
                                    }

                                    if (!isActiveDropdown) {
                                        menuBarCtx?.actions.activateBars();
                                        menuBarCtx?.dropdownMenuActionsRef.current?.showDropdownMenu();
                                    }
                                }} />
                        })}
                    </>}
                    
                </HorizontalList>

                <div className="MenuBar__quickTools">
                    <Bars
                        ref={menuBarCtx?.barsRef!}
                        onClick={() => {
                            menuBarCtx?.actions.toggleBars();
                            menuBarCtx?.dropdownMenuActionsRef.current?.toggleDropdownMenu();
                        }} />
                </div>
            </div>

            {useMemo(() =>
                <DropdownMenu
                    ref={menuBarCtx?.dropdownMenuRef}
                    actionsRef={menuBarCtx?.dropdownMenuActionsRef!} />,
                [menuBarCtx?.dropdownMenuActionsRef])}
        </MenuProvider>
    </View>
}