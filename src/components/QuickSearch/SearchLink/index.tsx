import { Link } from "../../Link";

export function AdvancedSearchLink() {
    // const searchCtx = useContext(SearchContext);

    const queryString = new URLSearchParams({
        keywords: encodeURIComponent(/* keywords || */ ""),
    }).toString();


    return <Link
        to={`/search?${queryString}`}
        label="Advanced Search" />
}