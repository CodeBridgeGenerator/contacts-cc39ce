
import { faker } from "@faker-js/faker";
export default (user,count,contactIdIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
contactId: contactIdIds[i % contactIdIds.length],
instagramId: faker.lorem.sentence(""),
linkedInId: faker.lorem.sentence(""),
facebookId: faker.lorem.sentence(""),
gitHubId: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
