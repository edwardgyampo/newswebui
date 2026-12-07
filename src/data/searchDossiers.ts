import type { DossierModel } from "../models/DossierModel";
import { dossiers } from "./dossiers";

export const searchDossiers = (args: {
    filter?: {
        title?: string,
        count?: number
    }
}): DossierModel[] => {
    const regExp = new RegExp(`${args.filter?.title}`, "i");

    return dossiers.filter(dossier => {
        return regExp.test(dossier.title);
    });
}