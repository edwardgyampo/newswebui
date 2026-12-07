import { type ArticleModel } from "./ArticleModel"
import { type BioModel } from "./BioModel"
import { type LogoModel } from "./LogoModel"

export type SiteModel = {
    logo: LogoModel,
    bio: BioModel,
    recommendedArticles: ArticleModel[],
}

