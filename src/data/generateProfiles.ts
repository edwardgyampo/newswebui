import type { ProfileModel } from "../models/ProfileModel";
import { generateProfile } from "./generateProfile";

type args = {
    qty: number
};

export const generateProfiles = (args: args): ProfileModel[] => {

    return Array(args.qty).fill(0).map(_ => {
        return generateProfile();
    });
    
}