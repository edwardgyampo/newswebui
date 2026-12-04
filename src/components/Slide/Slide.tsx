import { useContext } from "react";
import { MenuContext } from "../Menu/MenuProvider";
import { View, type ViewProps } from "../View/View";
import "./Slide.css";

export type SlideProps = ViewProps & {
    name: string;
};

export const Slide = (props: SlideProps) => {
    const { name, className, ...remainderProps } = props;
    const menu = useContext(MenuContext);
    const isActive = name === menu.activeMenuOption;
    const isPrevious = name === menu.previousMenuOption;
    
    const finalClassName = [
        className,
        "Slide",
        isActive && "Slide--active",
        isPrevious && "Slide--previous"
    ].filter(c => c).join(" ");

    return <View
        {...remainderProps}
        onAnimationEnd={e => {
            menu.actions?.setIsMenuDisabled(false);
            if (isPrevious) {
                e.currentTarget.classList.remove("Slide--previous");
            }
        }}
        onAnimationStart={() => menu.actions?.setIsMenuDisabled(true)}
        className={finalClassName}>
        {props.children}
    </View>;
};
