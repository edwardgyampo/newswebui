import type { HTMLProps } from "react";
import { classNameFromList } from "../../helpers/classNameFromList";
import "./ButtonBase.css";

export type ButtonBaseProps = Omit<HTMLProps<HTMLButtonElement>, "type">;

export const ButtonBase = (props: ButtonBaseProps) => {

    return <button
        {...props}
        className={classNameFromList([
            props.className,
            "ButtonBase"
        ])}>

        {props.children}

    </button>
}