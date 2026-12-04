import type { HTMLAttributes, RefObject } from "react";
import "./index.css";

export const Bars = (props: HTMLAttributes<HTMLButtonElement> & { ref: RefObject<HTMLButtonElement | null> }) => {

    return <button
        {...props}
        aria-label="Open menu"
        className={"Bars"}>
        <div className="Bars__bar Bars__bar--1"></div>
        <div className="Bars__bar Bars__bar--2"></div>
        <div className="Bars__bar Bars__bar--3"></div>
        <div className="Bars__bar Bars__bar--4"></div>
        <div className="Bars__bar Bars__bar--5"></div>
        <div className="Bars__bar Bars__bar--6"></div>
    </button>
}