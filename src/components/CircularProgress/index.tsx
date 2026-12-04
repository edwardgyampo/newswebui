import type { HTMLProps } from "react"
import "./index.css"
import { classNameFromList } from "../../helpers/classNameFromList"

export const CircularProgress = (props: HTMLProps<HTMLDivElement>) => {

    return <div
        className={classNameFromList([
            props.className,
            "CircularProgress"
        ])}>

    </div>
}