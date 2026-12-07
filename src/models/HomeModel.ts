import { type ArticleModel } from "./ArticleModel"
import { type HeadlineModel } from "./HeadlineModel"
import { type SeoModel } from "./SeoModel"

export type HomeModel = {
    headline: HeadlineModel,
    trending: ArticleModel[],
    seo: SeoModel
};