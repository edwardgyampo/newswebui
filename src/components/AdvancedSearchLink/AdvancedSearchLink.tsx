import { Link } from "../Link/Link";

export function AdvancedSearchLink() {

    const queryString = new URLSearchParams({
        keywords: encodeURIComponent(/* keywords || */ ""),
    }).toString();


    return <Link
        to={`/search?${queryString}`}
        label="Advanced Search" />
}