import type { HTMLProps } from "react"
import "./CircularProgress.css"
import { classNameFromList } from "../../helpers/classNameFromList"

export const CircularProgress = (props: HTMLProps<HTMLDivElement>) => {

    return <div
        className={classNameFromList([
            props.className,
            "CircularProgress"
        ])}>

    </div>
}