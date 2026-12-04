import type { ReactNode } from "react";
import { classNameFromList } from "../../helpers/classNameFromList";
import { ButtonBase, type ButtonBaseProps } from "../ButtonBase/ButtonBase";
import { Icon, type IconProps } from "../Icon/Icon";
import "./Button.css";

export type ButtonProps = ButtonBaseProps & {
    as?: React.ElementType,
    icon?: IconProps['name'],
    startIcon?: IconProps['name'],
    endIcon?: IconProps['name'],
    label?: ReactNode,
    variant?: "contained" | "outlined" | "text"
};

export function Button (props: ButtonProps) {

    const {
        as: Component = ButtonBase,
        icon,
        endIcon,
        startIcon,
        className,
        label,
        variant = "text",
        ...remainderProps
    } = props;

    return <Component
        {...remainderProps}
        className={classNameFromList([
            className,
            "Button",
            `Button--${variant}`
        ])}>

        {startIcon && <Icon
            className="Button__icon Button__startIcon"
            name={startIcon}>
            {startIcon}
        </Icon>}

        {!(startIcon || endIcon) && icon && <Icon
            className="Button__icon"
            name={icon}>
            {icon}
        </Icon>}

        {((typeof props.children === "string") || label)
            && <span className="Button__label">
                {typeof props.children === "string"
                    ? props.children
                    : label}
            </span>}

        {endIcon && <Icon
            className="Button__icon Button__endIcon"
            name={endIcon}>
            {endIcon}
        </Icon>}
    </Component>
}