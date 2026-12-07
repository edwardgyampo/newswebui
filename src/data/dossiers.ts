import { faker } from "@faker-js/faker";
import type { DossierModel } from "../models/DossierModel";

export const dossiers: DossierModel[] =
    faker.helpers.uniqueArray(faker.lorem.sentence, 12).map((title) => {
        return {
            id: faker.number.int(),
            documentId: faker.database.mongodbObjectId(),
            title: title
        }
    });