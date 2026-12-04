import { useContext, type HTMLProps } from "react"
import { Link } from "react-router"
import { getAbsoluteImageUrl } from "../../content/collection/Media/model"
import { Image } from "../Image/Image"
import { MenuBarContext } from "../MenuBar/MenuBarProvider"
import "./ArticleCard.css"
import type { Article } from "../../content/collection/Article/model"
import { HorizontalList } from "../HorizontalList"
import { View } from "../View"

export const ArticleCard = (props: HTMLProps<HTMLAnchorElement> & {
    modelProps: Article
}) => {

    const menuBarCtx = useContext(MenuBarContext);

    const iconUrl = props.modelProps?.icon?.[0]?.url;
    const coverUrl = props.modelProps.cover?.media?.[0].formats?.thumbnail?.url;

    const pageUrl = `/article/${props.modelProps.documentId}/${props.modelProps.slug}`;

    return <Link
        to={pageUrl}
        className="ArticleCard"
        onClick={(e) => {
            menuBarCtx?.actions.close();
            props.onClick?.(e);
        }}>
        <article className="ArticleCard__root">
            <div className="ArticleCard__imageContainer">
                <Image
                    className="ArticleCard__image"
                    src={coverUrl && getAbsoluteImageUrl({ url: coverUrl })} />
            </div>

            {/* {iconUrl && <Image
                className="ArticleCard__tagImage"
                src={getAbsoluteImageUrl({ url: iconUrl })} />} */}

            <HorizontalList className="ArticleCard__tags">
                {props.modelProps.tags.map(tag => {
                    return <div className="ArticleCard__tag">

                        <div className="ArticleCard__tagLabel">
                            {tag.name}
                        </div>
                    </div>
                })}
            </HorizontalList>


            <h6 className="ArticleCard__title">
                {props.modelProps.title}
            </h6>
        </article>
    </Link>
}