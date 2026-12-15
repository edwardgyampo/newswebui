import { useContext, type HTMLProps } from "react"
import { MenuProvider } from "../Menu/MenuProvider"
import { type MenuOptionProps } from "../MenuOption/MenuOption"
import { type SlideProps } from "../Slide/Slide"
import "./DualView.css"
import { DualViewDetail } from "./DualViewDetail"
import { DualViewMaster } from "./DualViewMaster"
import { DualViewContext } from "./DualViewProvider"

export type DualViewItem = {
    label: string,
    option: MenuOptionProps,
    slide: SlideProps
};

export type DualViewProps = HTMLProps<HTMLDivElement> & {
    backButtonLabel?: string,
    items?: DualViewItem[]
};

export const DualView = (props: DualViewProps) => {
    const ctx = useContext(DualViewContext);

    const {
        backButtonLabel = "backs",
        items = [],
        id,
        name,
        className,
        ...remainderProps
    } = props;

    const finalClassName = [
        className,
        `${id}DualView`,
        "DualView",
        "DualView--master"
    ].filter(c => c).join(" ");


    return <div
        {...remainderProps}
        ref={ctx?.ref}
        className={finalClassName}>

        <MenuProvider defaultOption="categories">

            <DualViewMaster {...props} />

            <DualViewDetail {...props} />

        </MenuProvider>
    </div>
}