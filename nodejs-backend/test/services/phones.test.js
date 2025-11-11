const assert = require("assert");
const app = require("../../src/app");

describe("phones service", () => {
  let thisService;
  let phoneCreated;

  beforeEach(async () => {
    thisService = await app.service("phones");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (phones)");
  });

  describe("#create", () => {
    const options = {"contactId":"aasdfasdfasdfadsfadfa","countryCode":"new value","number":23,"phoneType":"new value"};

    beforeEach(async () => {
      phoneCreated = await thisService.create(options);
    });

    it("should create a new phone", () => {
      assert.strictEqual(phoneCreated.contactId, options.contactId);
assert.strictEqual(phoneCreated.countryCode, options.countryCode);
assert.strictEqual(phoneCreated.number, options.number);
assert.strictEqual(phoneCreated.phoneType, options.phoneType);
    });
  });

  describe("#get", () => {
    it("should retrieve a phone by ID", async () => {
      const retrieved = await thisService.get(phoneCreated._id);
      assert.strictEqual(retrieved._id, phoneCreated._id);
    });
  });

  describe("#update", () => {
    let phoneUpdated;
    const options = {"contactId":"345345345345345345345","countryCode":"updated value","number":100,"phoneType":"updated value"};

    beforeEach(async () => {
      phoneUpdated = await thisService.update(phoneCreated._id, options);
    });

    it("should update an existing phone ", async () => {
      assert.strictEqual(phoneUpdated.contactId, options.contactId);
assert.strictEqual(phoneUpdated.countryCode, options.countryCode);
assert.strictEqual(phoneUpdated.number, options.number);
assert.strictEqual(phoneUpdated.phoneType, options.phoneType);
    });
  });

  describe("#delete", () => {
  let phoneDeleted;
    beforeEach(async () => {
      phoneDeleted = await thisService.remove(phoneCreated._id);
    });

    it("should delete a phone", async () => {
      assert.strictEqual(phoneDeleted._id, phoneCreated._id);
    });
  });
});