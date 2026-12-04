import { AppProvider } from "../../components/App/AppProvider"
import { Footer } from "../../components/Footer/Footer"
import { Link } from "../../components/Link/Link"
import { MenuBar } from "../../components/MenuBar/MenuBar"
import { MenuBarProvider } from "../../components/MenuBar/MenuBarProvider"
import { Page } from "../../components/Page/Page"
import { ThemeProvider } from "../../components/Theme/ThemeProvider"
import "./ErrorPage.css"

export const ErrorPage = (props: {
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