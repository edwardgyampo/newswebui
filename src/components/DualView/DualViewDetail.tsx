import type { SlideProps } from "../Slide";
import { View } from "../View";
import type { DualViewProps } from "./DualView";
import { DualViewSlide } from "./DualViewSlide";

export const DualViewDetail = (props: DualViewProps) => {

    return <View className={`${props.id}DualViewDetail DualViewDetail`}>

        {props.items
            ?.map(item => [item.label, item.slide] as [string, SlideProps])
            .map(([label, slide]) => {
                return <DualViewSlide
                    key={label}
                    {...slide}
                    id={props.id}
                    label={label} />
            })}
    </View>;
}