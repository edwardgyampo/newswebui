import { useContext, type ComponentProps } from "react"
import { Link as RouterLink } from "react-router"
import { Button, type ButtonProps } from "../Button"
import type { IconName } from "../Icon"
import { MenuBarContext } from "../MenuBar/Provider"
import "./index.css"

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