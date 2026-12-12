import { useContext, type HTMLProps } from "react"
import { Link } from "react-router"
import type { ArticleModel } from "../../models/ArticleModel"
import { HorizontalList } from "../HorizontalList"
import { Image } from "../Image/Image"
import { MenuBarContext } from "../MenuBar/MenuBarProvider"
import "./ArticleCard.css"

export const ArticleCard = (props: HTMLProps<HTMLAnchorElement> & {
    modelProps: ArticleModel
}) => {

    const menuBarCtx = useContext(MenuBarContext);
    const coverUrl = props.modelProps.cover?.media?.[0].formats?.thumbnail?.url;
    const pageUrl = `/article/${props.modelProps.documentId}/${props.modelProps.slug}`;

    return <Link
        to={pageUrl}
        className="ArticleCard"
        onClick={(e) => {
            menuBarCtx?.actions.close();
            props.onClick?.(e);
        }}>
        <div className="ArticleCard__imageContainer">
            <Image className="ArticleCard__image" src={coverUrl} />
        </div>

        <HorizontalList className="ArticleCard__tags">
            {props.modelProps.tags.map(tag => {
                return <div key={tag.id} className="ArticleCard__tag">

                    <div className="ArticleCard__tagLabel">
                        {tag.name}
                    </div>
                </div>
            })}
        </HorizontalList>

        <h6 className="ArticleCard__title">
            {props.modelProps.title}
        </h6>
    </Link>
}