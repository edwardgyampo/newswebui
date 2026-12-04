import { View, type ViewProps } from "../View/View";
import "./Page.css";

export const Page = (props: ViewProps) => {
    const className = [
        props.className,
        "Page"
    ].filter(c => c).join(" ");

    return <View
        {...props}
        className={className}>

        <div className="Page__content">
            {props.children}
        </div>
    </View>
}