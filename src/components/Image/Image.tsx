import { useState, type HTMLProps } from "react";
import { CircularProgress } from "../CircularProgress/CircularProgress";
import { Icon } from "../Icon/Icon";
import "./Image.css";

type ImageProps = HTMLProps<HTMLImageElement>;

export const Image = (props: ImageProps) => {
    const { className, ...builtinProps } = props;

    const [{ loading, data, error }, setState] = useState<{
        loading: boolean,
        error: Error | null,
        data: string | null | undefined
    }>({
        loading: Boolean(props.src),
        error: Boolean(props.src) ? null : new Error(`No "src" attribute`),
        data: null
    });

    const composedClassName = [
        className,
        "Image",
        loading ? "Image--loading" : "",
        data ? "Image--data" : "",
        error ? "Image--error" : ""
    ].filter(c => c).join(" ");

    return <div
        className={composedClassName}
        {...error ? { title: error.message } : {}}
        {...loading ? { title: "Image Loading" } : {} }>

        <Icon className="Image__blankImage" name="Image" />

        <Icon className="Image__brokenImage" name="BrokenImage" />

        {!error && loading && <CircularProgress className="Image__progress" />}

        {error && <span className="Image__error">
            {/* {error[0].message} */}
        </span>}

        <img
            {...builtinProps}
            loading="lazy"
            onLoad={() => setState(s => ({
                ...s,
                error: null,
                loading: false,
                data: props.src
            }))}
            onError={() => setState(s => ({
                ...s,
                error: new Error(`Image Not Found`),
                loading: false,
                data: null
            }))} />
    </div>
}