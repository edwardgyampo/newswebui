import { useSelectParam } from "../../helpers/useSelectParams";
import { type CheckboxProps, Checkbox } from "../Checkbox/Checkbox";


export function ParamOption(props: {
    param: string,
    name: string,
    label: string,
    checkboxProps?: CheckboxProps;
}) {
    const {
        selectValue,
        deselectValue,
        isSelectedValue
    } = useSelectParam({ name: props.param });

    const isSelected = isSelectedValue({ value: props.name });
    

    return <Checkbox
        {...props.checkboxProps}
        name={props.name}
        label={props.label}
        checked={isSelected}
        onChange={(checked, name) => {
            if (!name) return;
            if (checked) {
                selectValue({ value: name });
                return;
            }
            deselectValue({ value: name });
        }} />;
}
