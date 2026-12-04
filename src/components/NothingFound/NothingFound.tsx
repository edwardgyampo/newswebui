import { Newspaper } from "../../assets/SvgIcons"
import "./NothingFound.css"

export const NothingFound = () => {

    return <div className="NothingFound">
        {Newspaper}

        <div className="NothingFound__helperText">
            Enter keywords to search.
        </div>
    </div>
}