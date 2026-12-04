import type { HTMLProps } from "react";
import { Sort } from "../../assets/SvgIcons";
import "./Select.css";


export type SelectProps = {
    options: HTMLProps<HTMLOptionElement>[]
}

export const Select = (props: SelectProps) => {

    return <select className="Select">
        <button>
            {/* <selectedcontent>
            </selectedcontent> */}

            <span className="picker">
                {Sort}
            </span>
        </button>

        {props.options.map(option => 
            <option {...option}/>)}
    </select>;
}