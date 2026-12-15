import { useContext } from "react"
import { Link } from "../Link/Link"
import "./Footer.css"
import { AppContext } from "../App/AppProvider"
import type { ButtonProps } from "../Button/Button"

export const Footer = () => {
    const { siteRequest } = useContext(AppContext);


    return <footer className="Footer">
        <div className="Footer__content">
            {siteRequest?.data?.bio.profiles.map((profile, i) =>
                <Link
                    key={i}
                    buttonProps={{ 
                        variant: "text",
                        icon: profile.platform as ButtonProps['icon'],
                        'aria-label': `Go to our ${profile.platform} profile.`
                    }}
                    to={profile.url}
                    label={profile.platform}
                    target="_blank" />

            )}
        </div>
    </footer>
}