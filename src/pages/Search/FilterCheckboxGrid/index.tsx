import { useContext, type HTMLProps } from "react";
import { SearchContext } from "../../../components/Search/Provider";
import { Loading } from "../../../components/Loading";
import { classNameFromList } from "../../../helpers/classNameFromList";


export function CheckBoxGrid(props: HTMLProps<HTMLDivElement>) {
    const searchCtx = useContext(SearchContext);

    return <>
        {searchCtx?.searchRequest?.loading && <Loading />}

        {!searchCtx?.searchRequest?.loading
            && searchCtx?.searchRequest?.data
            && <div
                className={classNameFromList([
                    props.className,
                    "SearchPageFilter__checkboxGrid",
                ])}>

                {searchCtx?.resultsRendered}

            </div>}
    </>;
}
