import { Newspaper } from "../../assets/SvgIcons"
import "./index.css"

export const NothingFound = () => {

    return <div className="NothingFound">
        {Newspaper}

        <div className="NothingFound__helperText">
            Enter keywords to search.
        </div>
    </div>
}