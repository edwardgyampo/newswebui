import { faker } from "@faker-js/faker";
import { Slide, type SlideProps } from "../Slide";
import { classNameFromList } from "../../helpers/classNameFromList";
import { DualViewBackButton } from "./DualViewBackButton";
import { View } from "../View";

export const DualViewSlide = (props: SlideProps) => {
    
    return <Slide
        {...props}
        key={faker.string.uuid()}
        className={classNameFromList([
            `${props.id}DualViewSlide`,
            "DualViewSlide",
            props.className
        ])}
        children={<>
            <View
                className={classNameFromList([
                    `${props.id}DualViewSlide__header`,
                    "DualViewSlide__header"
                ])}>

                <DualViewBackButton
                    className={`${props.id}BackButton`}
                    aria-label={`Exit "${props.name}" screen.`} />

                {props.label}

            </View>

            <View className={`${props.id}DualViewSlide__content DualViewSlide__content`}>
                {props.children}
            </View>
        </>} />;
}