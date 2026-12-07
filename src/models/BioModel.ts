import { type ProfileModel } from "./ProfileModel";


export interface BioModel {
    id: number;
    name: string;
    profiles: ProfileModel[];
}