import { View } from "../View/View"
import "./Rule.css"

interface Props {
    orientation: "horizontal" | "vertical"
}

export const Rule = (props: Props) => {
    const { orientation = "horizontal" } = props;

    return <View
        className={`Rule Rule--${orientation}`}>
    </View>
}