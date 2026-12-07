import { faker } from "@faker-js/faker";
import { useContext, useImperativeHandle, useRef, type RefObject } from "react";
import { type CategoryModel } from "../../models/CategoryModel";
import { ArticleCard } from "../ArticleCard/ArticleCard";
import { HorizontalList } from "../HorizontalList/HorizontalList";
import { Link } from "../Link/Link";
import { Loading } from "../Loading/Loading";
import { MenuProvider } from "../Menu/MenuProvider";
import { MenuBarContext } from "../MenuBar/MenuBarProvider";
import { MenuOption } from "../MenuOption/MenuOption";
import { QuickSearch } from "../QuickSearch/QuickSearch";
import { Slide } from "../Slide/Slide";
import { Toolbar } from "../Toolbar/Toolbar";
import { View } from "../View/View";
import "./DropdownMenu.css";
import { articles } from "../../data/articles";

export type DropdownMenuActions = {
    showDropdownMenu: Function,
    hideDropdownMenu: Function,
    toggleDropdownMenu: Function
};

export const DropdownMenu = (props: {
    ref?: React.RefObject<HTMLDivElement | null>,
    actionsRef: RefObject<DropdownMenuActions | null>
}) => {

    const menuBarCtx = useContext(MenuBarContext);
    const innerRef = props.ref || useRef<HTMLDivElement | null>(null);

    useImperativeHandle(props.actionsRef, () => ({
        showDropdownMenu() {
            innerRef.current?.classList.add("DropdownMenu--active");
        },
        hideDropdownMenu() {
            innerRef.current?.classList.remove("DropdownMenu--active");
        },
        toggleDropdownMenu() {
            const isActive = innerRef.current?.classList.contains("DropdownMenu--active");
            innerRef.current?.classList.toggle("DropdownMenu--active", !isActive);
        },
    }), [props.actionsRef]);

    // Categories with articles.
    const categories = menuBarCtx?.categories.filter(c => {
        return articles.some(a => {
            return a.categories.some(ac => ac.name === c.name);
        });
    });

    return <View
        className={"DropdownMenu"}
        ref={innerRef}
        onTransitionEnd={e => {
            if (e.propertyName !== 'height') return;
            const element = e.currentTarget;
            const style = window.getComputedStyle(element);
            const height = Number.parseFloat(style.getPropertyValue("height"));
            const isAnimatedSlides = height !== 0;
            element.classList.toggle("DropdownMenu--animated-slides", isAnimatedSlides);
        }}>

        <Toolbar />

        <div className="DropdownMenu__content" >

            {!menuBarCtx?.categories && <Loading />}

            {categories?.map(category => {

                // Subcategories with articles. 
                const subCategories = category.children.filter(c => {
                    return articles.some(a => {
                        return a.categories.some(ac => ac.name === c.name);
                    });
                });

                return <Slide
                    key={faker.string.uuid()}
                    className="DropdownMenu__primarySlide"
                    name={category.name.toLowerCase()}>
                    <MenuProvider defaultOption={subCategories?.[0]?.name.toLowerCase()}>

                        <div className="DropdownMenu__optionsContainer">
                            <HorizontalList className="DropdownMenu__options">
                                <Link
                                    to={`/search?categories=${category.name}`}
                                    label={`all ${category.name}`.toUpperCase()} />

                                {subCategories?.map((subCategory: CategoryModel) =>
                                    <MenuOption
                                        key={faker.string.uuid()}
                                        name={subCategory.name.toLowerCase()}
                                        label={subCategory.name}
                                        buttonProps={{
                                            variant: "outlined",
                                            'aria-label': "Select subcategory"
                                        }} />
                                )}
                            </HorizontalList>
                        </div>

                        <div className="Slides ArticleMenus">
                            {subCategories?.map((subCategory: CategoryModel) =>
                                <Slide
                                    key={faker.string.uuid()}
                                    className="DropdownMenu__secondarySlide"
                                    name={subCategory.name.toLowerCase()}>
                                    <div className="DropdownMenu__cardsContainer">

                                        {articles.filter(article => {
                                            return article.categories.filter(category => {
                                                return category.name === subCategory.name;
                                            }).length > 0;
                                        }).slice?.(0, 9).map(article => {

                                            return <ArticleCard
                                                key={article.id}
                                                modelProps={article}
                                            />
                                        })}
                                    </div>
                                </Slide>
                            )}
                        </div>
                    </MenuProvider>
                </Slide>
            })}

            <QuickSearch />
        </div>
    </View>
}