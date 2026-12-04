import type { Comment } from "../../content/collection/Comment/model"
import { getAbsoluteImageUrl } from "../../content/collection/Media/model"
import { truncateString } from "../../helpers/truncateString"
import { Image } from "../Image/Image"
import { View, type ViewProps } from "../View/View"
import "./Opinion.css"

export const OpinionSkeleton = (props: ViewProps & {
    commentProps: Comment
}) => {

    const image = "";

    return <View
        className={[
            props.className,
            `Opinion`,
            "Skeleton"
        ].filter(b => b).join(" ")}>

        <div className="Opinion__authorAvatar Skeleton__item">
            <Image src={image ? getAbsoluteImageUrl({ url: image }) : ""} />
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