import type { Comment } from "../../content/collection/Comment/model"
import { getAbsoluteImageUrl } from "../../content/collection/Media/model"
import { truncateString } from "../../helpers/truncateString"
import { Image } from "../Image/Image"
import { View, type ViewProps } from "../View/View"
import "./Opinion.css"

export const Opinion = (props: ViewProps & {
    commentProps: Comment
}) => {

    const image = props.commentProps.author?.profiles?.[0]?.photo?.url;

    return <View className={[props.className, `Opinion`].filter(b => b).join(" ")}>

        <div className="Opinion__authorAvatar">
            <Image 
                {...image ? { src: getAbsoluteImageUrl({ url: image }) } : {}} />
        </div>

        <div className="Opinion__textContainer">
            <div className="Opinion__authorFullName">
                {props.commentProps.author?.name}
            </div>

            <div className="Opinion__authorMessage">
                {truncateString(props.commentProps.content, { max: 240 })}
            </div>
        </div>
    </View>
}