import { useContext, useMemo, useRef, type HTMLProps, type MouseEvent } from "react";
import { classNameFromList } from "../../helpers/classNameFromList";
import { Button, type ButtonProps } from "../Button/Button";
import { MenuContext } from "../Menu/MenuProvider";
import "./MenuOption.css";
import type { IconButtonProps } from "../IconButton/IconButton";

let timeout_mouseEnter: number;

export type MenuOptionProps = Omit<HTMLProps<HTMLButtonElement>, "onClick"> & {
    buttonProps?: Omit<ButtonProps, "onClick"> | Omit<IconButtonProps, "onClick">,
    label?: string,
    name: string,
    onActivate?: (e: MouseEvent) => void,
    onDeactivate?: (e: MouseEvent) => void,
    isToggle?: boolean,
    onClick?: (e: MouseEvent, state?: { isActive: boolean }) => void,
    trigger?: "click" | "hover",
};

export const MenuOption = (props: MenuOptionProps) => {
    const {
        trigger = "click",
        label,
        buttonProps,
        onActivate,
        onDeactivate,
        isToggle,
        className: propsClassName,
        ...remainderProps
    } = props;

    const ref = useRef<HTMLButtonElement>(null);
    const menuContext = useContext(MenuContext);

    const isActive = menuContext.activeMenuOption
        ? (menuContext.activeMenuOption === props.name)
        : false;

    const isPrevious = menuContext.previousMenuOption
        ? (menuContext.previousMenuOption === props.name)
        : false;

    const className = useMemo(() => classNameFromList([
        propsClassName,
        "MenuOption",
        isActive && "MenuOption--active",
        isPrevious && "MenuOption--previous"
    ]), [
        menuContext.activeMenuOption,
        menuContext.previousMenuOption,
        menuContext.isMenuDisabled,
        props.name,
        ref
    ]);

    function activate(e: MouseEvent<HTMLButtonElement>) {
        menuContext.actions?.selectMenuOption(props.name);
        onActivate?.(e);
    }

    function deactivate(e: MouseEvent<HTMLButtonElement>) {
        menuContext.actions?.deselectMenuOption(props.name);
        onDeactivate?.(e);
    }

    function handleMouseEnter(e: MouseEvent<HTMLButtonElement>) {
        if (trigger === "click") return;
        timeout_mouseEnter = setTimeout(() => {
            activate(e);
            props.buttonProps?.onMouseEnter?.(e);
        }, 250);
    }

    function handleMouseLeave(e: MouseEvent<HTMLButtonElement>) {
        if (trigger === "click") return;
        clearTimeout(timeout_mouseEnter);
        props.buttonProps?.onMouseLeave?.(e);
    }

    function handleClick(e: MouseEvent<HTMLButtonElement>) {
        if (trigger === "hover") return;

        if (isToggle && isActive) {
            deactivate(e);
        }
        else {
            activate(e);
        }

        props.onClick?.(e, { isActive });
    }

    return <Button
        {...remainderProps as any}
        {...buttonProps}
        ref={ref}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        label={label}
        className={className} />
}