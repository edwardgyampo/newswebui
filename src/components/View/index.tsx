import { type HTMLProps, type Ref } from "react";

export type ViewProps = HTMLProps<HTMLDivElement> & {
    ref?: Ref<HTMLDivElement>,
    as?: React.ElementType,
};

export const View = (props: ViewProps) => {
    const { ref, as: Component = 'div', ...remainderProps } = props;
    const className = [props.className, "View"].filter(b => b).join(" ");

    return <Component
        {...remainderProps}
        ref={ref}
        className={className}>
        {props.children}
    </Component>
}