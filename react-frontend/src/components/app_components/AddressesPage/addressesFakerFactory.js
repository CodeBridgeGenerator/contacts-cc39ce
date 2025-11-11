
import { faker } from "@faker-js/faker";
export default (user,count,contactIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
contactId: contactIdIds[i % contactIdIds.length],
street1: faker.lorem.sentence(1),
street2: faker.lorem.sentence(1),
poscode: faker.lorem.sentence(1),
city: faker.lorem.sentence(1),
state: faker.lorem.sentence(1),
province: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
