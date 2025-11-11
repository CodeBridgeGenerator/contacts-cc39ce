const assert = require("assert");
const app = require("../../src/app");

describe("contactpositions service", () => {
  let thisService;
  let contactpositionCreated;

  beforeEach(async () => {
    thisService = await app.service("contactpositions");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (contactpositions)");
  });

  describe("#create", () => {
    const options = {"contactId":"aasdfasdfasdfadsfadfa","company":"new value","position":"new value","startDate":1762828826529,"status":"new value"};

    beforeEach(async () => {
      contactpositionCreated = await thisService.create(options);
    });

    it("should create a new contactposition", () => {
      assert.strictEqual(contactpositionCreated.contactId, options.contactId);
assert.strictEqual(contactpositionCreated.company, options.company);
assert.strictEqual(contactpositionCreated.position, options.position);
assert.strictEqual(contactpositionCreated.startDate, options.startDate);
assert.strictEqual(contactpositionCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a contactposition by ID", async () => {
      const retrieved = await thisService.get(contactpositionCreated._id);
      assert.strictEqual(retrieved._id, contactpositionCreated._id);
    });
  });

  describe("#update", () => {
    let contactpositionUpdated;
    const options = {"contactId":"345345345345345345345","company":"updated value","position":"updated value","startDate":null,"status":"updated value"};

    beforeEach(async () => {
      contactpositionUpdated = await thisService.update(contactpositionCreated._id, options);
    });

    it("should update an existing contactposition ", async () => {
      assert.strictEqual(contactpositionUpdated.contactId, options.contactId);
assert.strictEqual(contactpositionUpdated.company, options.company);
assert.strictEqual(contactpositionUpdated.position, options.position);
assert.strictEqual(contactpositionUpdated.startDate, options.startDate);
assert.strictEqual(contactpositionUpdated.status, options.status);
    });
  });

  describe("#delete", () => {
  let contactpositionDeleted;
    beforeEach(async () => {
      contactpositionDeleted = await thisService.remove(contactpositionCreated._id);
    });

    it("should delete a contactposition", async () => {
      assert.strictEqual(contactpositionDeleted._id, contactpositionCreated._id);
    });
  });
});