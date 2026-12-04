import { faker } from "@faker-js/faker"
import { useContext, type HTMLProps } from "react"
import { classNameFromList } from "../../helpers/classNameFromList"
import { type ButtonProps } from "../Button/Button"
import { IconButton } from "../IconButton/IconButton"
import { MenuProvider } from "../Menu/MenuProvider"
import { MenuOption, type MenuOptionProps } from "../MenuOption/MenuOption"
import { Slide, type SlideProps } from "../Slide/Slide"
import { MasterDetailContext } from "./MasterDetailProvider"
import "./MasterDetail.css"

export type MasterDetailItem = {
    label: string,
    option: MenuOptionProps,
    slide: SlideProps
};

export const MasterDetail = (props: HTMLProps<HTMLDivElement> & {
    backButtonLabel?: string,
    items?: MasterDetailItem[]
}) => {
    const ctx = useContext(MasterDetailContext);

    const {
        backButtonLabel = "backs",
        items = [],
        className,
        ...remainderProps
    } = props;

    const _className = [
        className,
        `${className}__MasterDetail`,
        "MasterDetail",
        "MasterDetail--master"
    ].filter(c => c).join(" ");

    return <div
        {...remainderProps}
        ref={ctx?.ref}
        className={_className}>

        <MenuProvider defaultOption="categories">
            <div
                className={classNameFromList([
                    "MasterDetail__master",
                    `${className}__MasterDetail__master`
                ])}>

                <div
                    className={classNameFromList([
                        "MasterDetail__itemsContainer",
                        `${className}__MasterDetail__itemsContainer`
                    ])}>

                    {items
                        .map(item => item.option)
                        .map(option =>
                            <MenuOption
                                {...option}
                                onClick={(e) => {
                                    ctx?.actions.setState("detail");
                                    option.onClick?.(e);
                                }}
                                buttonProps={{
                                    ...option.buttonProps,
                                    endIcon: option.buttonProps?.endIcon || "ArrowForward",
                                    "aria-label": `Go to "${option.label}" screen.`
                                }}
                                key={faker.string.uuid()} />)}
                </div>

                {props.children}
            </div>

            <div
                className={[
                    "MasterDetail__detail",
                    `${className}__MasterDetail__detail`
                ].filter(c => c).join(" ")}>

                {items
                    .map(item => [item.label, item.slide] as [string, SlideProps])
                    .map(([label, slide]) =>
                        <Slide
                            key={faker.string.uuid()}
                            {...slide}
                            className={classNameFromList([
                                `${className}__MasterDetail__slide`,
                                "MasterDetail__slide",
                                slide.className
                            ])}
                            children={<>
                                <div
                                    className={classNameFromList([
                                        `${className}__MasterDetail__slideHeader`,
                                        "MasterDetail__slideHeader"
                                    ])}>
                                    <BackButton 
                                        className={className}
                                        aria-label={`Exit "${slide.name}" screen.`} />
                                    {label}
                                </div>

                                <div className={classNameFromList([
                                    `${className}__MasterDetail__slideContent`,
                                    "MasterDetail__slideContent"
                                ])}>
                                    {slide.children}
                                </div>
                            </>} />)}
            </div>
        </MenuProvider>
    </div>
}

function BackButton(props: ButtonProps) {
    const ctx = useContext(MasterDetailContext);

    return <IconButton
        {...props}
        icon="ArrowBackIosNew"
        className={[
            "MasterDetail__backButton",
            `${props.className}__MasterDetail__backButton`
        ].filter(c => c).join(" ")}

        onClick={() => {
            ctx?.actions.setState("master");
        }} />
}