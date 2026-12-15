import { type HTMLProps, type Ref } from "react";
import { classNameFromList } from "../../helpers/classNameFromList";

export type ViewProps = HTMLProps<HTMLDivElement> & {
    ref?: Ref<HTMLDivElement>,
    as?: React.ElementType,
};

export const View = (props: ViewProps) => {
    let {
        children,
        className,
        ref,
        as: Component = 'div',
        ...remainderProps
    } = props;

    className = classNameFromList([
        className,
        "View"
    ]);

    return <Component
        {...remainderProps}
        ref={ref}
        className={className}>
        {children}
    </Component>
}