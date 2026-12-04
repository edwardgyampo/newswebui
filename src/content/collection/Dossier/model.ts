import { AllDossiers } from "../Article/model";


export type Dossier = {
    id: number;
    documentId: string;
    title: string;
};

export const searchDossiers = (args: {
    filter?: {
        title?: string,
        count?: number
    }
}): Dossier[] => {
    const regExp = new RegExp(`${args.filter?.title}`, "i");

    return AllDossiers.filter(dossier => {
        return regExp.test(dossier.title);
    });
}