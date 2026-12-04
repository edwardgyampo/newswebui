import { useContext, useEffect } from "react";
import { getAbsoluteImageUrl } from "../../content/collection/Media/model";
import { AppContext } from "../App/AppProvider";

export const Favicon = () => {
    const { siteRequest } = useContext(AppContext);

    useEffect(() => {
        if (!siteRequest?.data?.logo) return;
        const linkLight = document.querySelector(`link[rel="icon"]`);
        const linkDark = document.querySelector(`link[rel="icon"][media="(prefers-color-scheme: dark)"]`);
        linkLight?.setAttribute("href", getAbsoluteImageUrl({ url: siteRequest?.data?.logo.dark.url }) || "");
        linkDark?.setAttribute("href", getAbsoluteImageUrl({ url: siteRequest?.data?.logo.light.url }) || "");
    }, [siteRequest?.data?.logo]);

    return <></>
}