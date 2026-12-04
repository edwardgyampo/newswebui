import { faker } from "@faker-js/faker";

export const getSampleUserImageUrl = () => {
    const group = ["men", "women"][faker.number.int({ min: 0, max: 1 })];
    const id = faker.number.int({ min: 1, max: 100 });
    
    return `https://randomuser.me/api/portraits/${group}/${id}.jpg`;
}