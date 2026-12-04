import { Button, type ButtonProps } from "../Button";
import "./index.css";


export const Error = (props: {
    errorProps: Error,
    buttonProps: ButtonProps
}) => {

    return <div className="Error">
        <span className="Error__message">
            {props.errorProps.message}
        </span>

        <Button {...props.buttonProps} />
    </div>
}