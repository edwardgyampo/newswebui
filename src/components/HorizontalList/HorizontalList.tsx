import type { HTMLProps } from "react";
import "./HorizontalList.css";

export const HorizontalList = (props: HTMLProps<HTMLDivElement>) => {
    const { className, ...remainderProps } = props;

    const _className = [
        className,
        "HorizontalList",
    ].filter(c => c).join(" ");

    return <div {...remainderProps}
        className={_className}>
        <div className="HorizontalList__items">
            {props.children}
        </div>
    </div>
}