import { faker } from "@faker-js/faker";
import { getSampleProfiles, type Profile } from "../Profile/model";

export interface Bio {
    id: number;
    name: string;
    profiles: Profile[];
}

export const getSampleBio = () : Bio => {
    return {
        id: faker.number.int(),
        name: faker.person.fullName(),
        profiles: getSampleProfiles({ qty: 2 })
    }
}