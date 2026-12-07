import { type MediaModel } from "./MediaModel";

export interface ProfileModel {
    id: number;
    platform: string;
    url: string;
    photo: MediaModel;
}