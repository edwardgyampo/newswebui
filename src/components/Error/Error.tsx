import { Button, type ButtonProps } from "../Button/Button";
import "./Error.css";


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