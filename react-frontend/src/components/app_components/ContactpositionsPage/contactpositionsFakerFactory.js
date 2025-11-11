
import { faker } from "@faker-js/faker";
export default (user,count,contactIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
contactId: contactIdIds[i % contactIdIds.length],
company: faker.lorem.sentence(1),
position: faker.lorem.sentence(1),
startDate: faker.lorem.sentence(1),
status: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
