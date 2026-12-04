import { useState, type HTMLProps } from "react";
import { CircularProgress } from "../CircularProgress/CircularProgress";
import "./Image.css";
import { Icon } from "../Icon/Icon";

type ImageProps = HTMLProps<HTMLImageElement>;

export const Image = (props: ImageProps) => {
    const { className, ...builtinProps } = props;

    const [{ loading, data, error }, setState] = useState<{
        loading: boolean,
        error: Error[],
        data: string | null | undefined
    }>({
        loading: Boolean(props.src),
        error: Boolean(props.src) ? [] : [new Error(`No "src" attribute`)],
        data: null
    });

    const composedClassName = [
        className,
        "Image",
        loading ? "Image--loading" : "",
        data ? "Image--data" : "",
        error.length > 0 ? "Image--error" : ""
    ].filter(c => c).join(" ");

    return <div
        className={composedClassName}
        title={error.length > 0 ? error[0].message : undefined}>

        {!error && loading && <CircularProgress className="Image__progress" />}

        <Icon className="Image__brokenImage" name="BrokenImage" />

        {error.length > 0 && <span className="Image__error">
            {/* {error[0].message} */}
        </span>}

        <img
            {...builtinProps}
            loading="lazy"
            {...props.src ? { src: props.src } : {} }
            onLoad={() => setState(s => ({
                ...s,
                error: [],
                loading: false,
                data: props.src
            }))}
            onError={() => setState(s => ({
                ...s,
                error: [...error, new Error(`Not received`)],
                loading: false,
                data: null
            }))} />
    </div>
}