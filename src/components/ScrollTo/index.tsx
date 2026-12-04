import { useEffect } from "react";
import { useLocation } from "react-router";

export const ScrollTo = (args: ScrollToOptions) => {
    const location = useLocation();

    useEffect(() => {
        // document.getElementById('root')!.scrollTop = 0;
        document.getElementById('root')!.scrollTo(args);
    }, [location.pathname]);

    return <></>;
}