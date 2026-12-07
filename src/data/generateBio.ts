import { faker } from "@faker-js/faker"
import type { BioModel } from "../models/BioModel"
import { generateProfiles } from "./generateProfiles"


export const generateBio = () : BioModel => {
    return {
        id: faker.number.int(),
        name: faker.person.fullName(),
        profiles: generateProfiles({ qty: 2 })
    }
}