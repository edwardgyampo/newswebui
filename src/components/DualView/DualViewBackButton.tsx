import { useContext } from "react";
import type { ButtonProps } from "../Button";
import { DualViewContext } from "./DualViewProvider";
import { IconButton } from "../IconButton";
import { classNameFromList } from "../../helpers/classNameFromList";

export function DualViewBackButton(props: ButtonProps) {
    const ctx = useContext(DualViewContext);
    
    return <IconButton
        {...props}
        icon="ArrowBackIosNew"
        className={classNameFromList([
            `${props.id}DualViewBackButton`,
            "DualViewBackButton"
        ])}

        onClick={() => {
            ctx?.actions.setState("master");
        }} />
}