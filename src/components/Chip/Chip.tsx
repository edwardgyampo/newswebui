import { classNameFromList } from "../../helpers/classNameFromList";
import { Button, type ButtonProps } from "../Button/Button";
import "./Chip.css"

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