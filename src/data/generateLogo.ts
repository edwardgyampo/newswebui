import type { LogoModel } from "../models/LogoModel"
import { generateAvatar } from "./generateAvatar"

export const generateLogo = (): LogoModel => {
    return {
        light: generateAvatar(),
        dark: generateAvatar()
    }
}