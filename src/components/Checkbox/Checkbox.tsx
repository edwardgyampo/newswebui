import { faker } from "@faker-js/faker";
import { useEffect, useRef, useState, type HTMLProps } from "react";
import { Icon, type IconName } from "../Icon/Icon";
import "./Checkbox.css";

export type CheckboxIconProps = { on: IconName, off: IconName } | IconName;
export type CheckboxTitleProps = { on: string, off: string } | string;

export type CheckboxProps = Omit<HTMLProps<HTMLInputElement>, "title" | "onChange"> & {
    title?: CheckboxTitleProps,
    icon?: CheckboxIconProps,
    onChange?: (checked: boolean, name?: string) => void
};

export const Checkbox = (props: CheckboxProps) => {
    const [checked, setChecked] = useState<boolean>(Boolean(props.checked));
    const ref = useRef<HTMLDivElement>(null);
    const builtinRef = useRef<HTMLInputElement>(null);
    const fakeId = faker.string.uuid();

    const { className, title, icon, label, onChange, ...remainderProps } = props;

    const _className = [
        className,
        "Checkbox",
        `Checkbox--${checked}`
    ].filter(c => c).join(" ");

    useEffect(() => {
        setChecked(Boolean(props.checked));
    }, [props.checked]);

    return <div
        className={_className}
        ref={ref}
        title={(typeof title === "string") ? title : (checked ? title?.on : title?.off)}
        onClick={_ => {
            onChange?.(!checked, builtinRef.current?.name);
            setChecked(_ => !checked);
        }}>

        <input
            {...remainderProps}
            name={remainderProps.name?.toLowerCase() || label?.toLowerCase()}
            ref={builtinRef}
            id={fakeId}
            readOnly
            checked={checked}
            type="checkbox"
            className="Checkbox__builtinChecker" />

        {label && <label
            className="Checkbox__builtinLabel"
            htmlFor={fakeId}>
            {props.label}
        </label>}

        {!icon && <div className="Checkbox__proxyChecker" >
            <Icon name="Check" />
        </div>}

        {icon && <Icon
            className="Checkbox__icon"
            name={typeof icon === "object"
                ? (checked ? icon.on : icon.off)
                : icon} />}

        {label && <span
            className="Checkbox__proxyLabel">
            {label}
        </span>}
    </div>
}