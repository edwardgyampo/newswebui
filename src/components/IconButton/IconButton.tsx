import { classNameFromList } from "../../helpers/classNameFromList"
import { Button, type ButtonProps } from "../Button/Button"
import { Icons, type IconName } from "../Icon/Icon"
import "./IconButton.css"


export interface IconButtonProps extends ButtonProps {
    icon: IconName
}

export const IconButton = (props: IconButtonProps) => {
    const { icon, ...remainderProps } = props;

    return <Button
        {...remainderProps}
        className={classNameFromList([
            remainderProps.className,
            "Button--noLabel"
        ])}
        startIcon={icon}>
        <span className="IconButton__icon">
            {Icons[icon]}
        </span>
    </Button>
}