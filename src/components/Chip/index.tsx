import { classNameFromList } from "../../helpers/classNameFromList";
import { Button, type ButtonProps } from "../Button";
import "./index.css"

export const Chip = (props: ButtonProps) => {
    const { className, ...remainderProps } = props;

    return <Button
        {...remainderProps}
        className={classNameFromList([
            className,
            "Chip"
        ])}
        label={props.label}
    />
}