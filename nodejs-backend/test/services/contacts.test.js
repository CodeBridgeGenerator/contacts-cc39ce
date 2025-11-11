const assert = require("assert");
const app = require("../../src/app");

describe("contacts service", () => {
  let thisService;
  let contactCreated;

  beforeEach(async () => {
    thisService = await app.service("contacts");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (contacts)");
  });

  describe("#create", () => {
    const options = {"contactName":"new value","title":"new value"};

    beforeEach(async () => {
      contactCreated = await thisService.create(options);
    });

    it("should create a new contact", () => {
      assert.strictEqual(contactCreated.contactName, options.contactName);
assert.strictEqual(contactCreated.title, options.title);
    });
  });

  describe("#get", () => {
    it("should retrieve a contact by ID", async () => {
      const retrieved = await thisService.get(contactCreated._id);
      assert.strictEqual(retrieved._id, contactCreated._id);
    });
  });

  describe("#update", () => {
    let contactUpdated;
    const options = {"contactName":"updated value","title":"updated value"};

    beforeEach(async () => {
      contactUpdated = await thisService.update(contactCreated._id, options);
    });

    it("should update an existing contact ", async () => {
      assert.strictEqual(contactUpdated.contactName, options.contactName);
assert.strictEqual(contactUpdated.title, options.title);
    });
  });

  describe("#delete", () => {
  let contactDeleted;
    beforeEach(async () => {
      contactDeleted = await thisService.remove(contactCreated._id);
    });

    it("should delete a contact", async () => {
      assert.strictEqual(contactDeleted._id, contactCreated._id);
    });
  });
});