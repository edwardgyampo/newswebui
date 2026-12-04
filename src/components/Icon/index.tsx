import type { HTMLProps } from "react";
import * as Icons from "../../assets/SvgIcons";
import { classNameFromList } from "../../helpers/classNameFromList";
import "./index.css";
export * as Icons from "../../assets/SvgIcons";

export type IconName = keyof typeof Icons;
 
export type IconProps = HTMLProps<HTMLSpanElement> & {
    name: IconName
};

export const Icon = (props: IconProps) => {

    return <span
        className={classNameFromList([
            props.className,
            "Icon"
        ])}>

        {Icons[props.name]}
        
    </span>
}