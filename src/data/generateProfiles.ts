import type { ProfileModel } from "../models/ProfileModel";
import { generatePlatforms } from "./generatePlatforms";
import { generateProfile } from "./generateProfile";

type args = {
    qty: number
};

export const generateProfiles = (args: args): ProfileModel[] => {
    const platforms = generatePlatforms(2);

    return Array(args.qty).fill(0).map((_,i) => {
        const profile = generateProfile();
        // Vary platforms using predefined platform list.
        profile.platform = platforms[i];
        return profile;
    });
}