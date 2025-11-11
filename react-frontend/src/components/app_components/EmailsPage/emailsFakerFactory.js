
import { faker } from "@faker-js/faker";
export default (user,count,contactIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
contactId: contactIdIds[i % contactIdIds.length],
emailId: faker.lorem.sentence(1),
emailType: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
