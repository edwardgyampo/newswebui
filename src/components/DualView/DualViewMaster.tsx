import { faker } from "@faker-js/faker";
import { useContext } from "react";
import { MenuOption, type MenuOptionProps } from "../MenuOption";
import { View } from "../View";
import type { DualViewProps } from "./DualView";
import { DualViewContext } from "./DualViewProvider";

export const DualViewMaster = (props: DualViewProps) => {
    const ctx = useContext(DualViewContext);
    const { id } = props;

    return <View className={`${id}DualViewMaster DualViewMaster`}>

        <View className={`${id}DualViewMaster__items`}>
            {props.items?.map(item => item.option).map(option => {

                const props: MenuOptionProps = {
                    ...option,
                    onClick: e => {
                        ctx?.actions.setState("detail");
                        option.onClick?.(e);
                    },
                    buttonProps: {
                        ...option.buttonProps,
                        endIcon:
                            option.buttonProps?.endIcon
                            || "ArrowForward",
                        "aria-label":
                            `Go to "${option.label}" screen.`
                    }
                };

                return <MenuOption
                    key={faker.string.uuid()}
                    {...props} />
            })}
        </View>

        {props.children}
    </View>;
}