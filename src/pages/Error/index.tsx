import { AppProvider } from "../../components/App/Provider"
import { Footer } from "../../components/Footer"
import { Link } from "../../components/Link"
import { MenuBar } from "../../components/MenuBar"
import { MenuBarProvider } from "../../components/MenuBar/Provider"
import { Page } from "../../components/Page"
import { ThemeProvider } from "../../components/Theme/Provider"
import "./index.css"

export const Error = (props: {
    message?: string,
    code?: string,
    helpText?: string
}) => {
    return <AppProvider>
        <ThemeProvider>
            <MenuBarProvider>
                <MenuBar />

                <Page className="ErrorPage">
                    <div className="ErrorPage__message">
                        {props.message || "The requested resource was not found!"}
                    </div>

                    <div className="ErrorPage__code">
                        {props.code || 404}
                    </div>

                    <div className="ErrorPage__helpText">
                        {props.helpText || "Please try again later."}
                    </div>

                    <Link to="/home" label="Go to Home" />
                </Page>

                <Footer />
            </MenuBarProvider>
        </ThemeProvider>
    </AppProvider>
}