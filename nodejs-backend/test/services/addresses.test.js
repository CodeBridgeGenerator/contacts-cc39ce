const assert = require("assert");
const app = require("../../src/app");

describe("addresses service", () => {
  let thisService;
  let addressCreated;

  beforeEach(async () => {
    thisService = await app.service("addresses");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (addresses)");
  });

  describe("#create", () => {
    const options = {"contactId":"aasdfasdfasdfadsfadfa","street1":"new value","street2":"new value","poscode":23,"city":"new value","state":"new value","province":"new value","country":"new value"};

    beforeEach(async () => {
      addressCreated = await thisService.create(options);
    });

    it("should create a new address", () => {
      assert.strictEqual(addressCreated.contactId, options.contactId);
assert.strictEqual(addressCreated.street1, options.street1);
assert.strictEqual(addressCreated.street2, options.street2);
assert.strictEqual(addressCreated.poscode, options.poscode);
assert.strictEqual(addressCreated.city, options.city);
assert.strictEqual(addressCreated.state, options.state);
assert.strictEqual(addressCreated.province, options.province);
assert.strictEqual(addressCreated.country, options.country);
    });
  });

  describe("#get", () => {
    it("should retrieve a address by ID", async () => {
      const retrieved = await thisService.get(addressCreated._id);
      assert.strictEqual(retrieved._id, addressCreated._id);
    });
  });

  describe("#update", () => {
    let addressUpdated;
    const options = {"contactId":"345345345345345345345","street1":"updated value","street2":"updated value","poscode":100,"city":"updated value","state":"updated value","province":"updated value","country":"updated value"};

    beforeEach(async () => {
      addressUpdated = await thisService.update(addressCreated._id, options);
    });

    it("should update an existing address ", async () => {
      assert.strictEqual(addressUpdated.contactId, options.contactId);
assert.strictEqual(addressUpdated.street1, options.street1);
assert.strictEqual(addressUpdated.street2, options.street2);
assert.strictEqual(addressUpdated.poscode, options.poscode);
assert.strictEqual(addressUpdated.city, options.city);
assert.strictEqual(addressUpdated.state, options.state);
assert.strictEqual(addressUpdated.province, options.province);
assert.strictEqual(addressUpdated.country, options.country);
    });
  });

  describe("#delete", () => {
  let addressDeleted;
    beforeEach(async () => {
      addressDeleted = await thisService.remove(addressCreated._id);
    });

    it("should delete a address", async () => {
      assert.strictEqual(addressDeleted._id, addressCreated._id);
    });
  });
});