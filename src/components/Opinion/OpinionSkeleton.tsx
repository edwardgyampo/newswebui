import type { CommentModel } from "../../models/CommentModel"
import { truncateString } from "../../helpers/truncateString"
import { Image } from "../Image/Image"
import { View, type ViewProps } from "../View/View"
import "./Opinion.css"

export const OpinionSkeleton = (props: ViewProps & {
    commentProps: CommentModel
}) => {

    const image = "";

    return <View
        className={[
            props.className,
            `Opinion`,
            "Skeleton"
        ].filter(b => b).join(" ")}>

        <div className="Opinion__authorAvatar Skeleton__item">
            <Image {...image ? { src: image } : {} } />
        </div>

        <div className="Opinion__textContainer">
            <div className="Opinion__authorFullName Skeleton__item">
                {props.commentProps.author?.name}
            </div>

            <div className="Opinion__authorMessage Skeleton__item">
                {truncateString(props.commentProps.content, { max: 240 })}
            </div>
        </div>
    </View>
}