import { useContext, type ComponentProps } from "react"
import { Link as RouterLink } from "react-router"
import { Button, type ButtonProps } from "../Button/Button"
import type { IconName } from "../Icon/Icon"
import { MenuBarContext } from "../MenuBar/MenuBarProvider"
import "./Link.css"

export const Link = (props: ComponentProps<typeof RouterLink> & {
    icon?: IconName,
    label?: string,
    buttonProps?: ButtonProps
}) => {
    const { icon, label, className, buttonProps, ...remainderProps } = props;
    const menuBarCtx = useContext(MenuBarContext);

    const _className = [
        className,
        "Link"
    ].filter(c => c).join(" ");

    return <RouterLink
        {...remainderProps}
        onClick={() => {
            menuBarCtx?.actions.close();
        }}
        className={_className}>

        <Button
            as="span"
            startIcon={icon}
            label={label}
            variant="contained"
            {...buttonProps} />

    </RouterLink>
}