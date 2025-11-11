const assert = require("assert");
const app = require("../../src/app");

describe("socialmedias service", () => {
  let thisService;
  let socialmediaCreated;

  beforeEach(async () => {
    thisService = await app.service("socialmedias");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (socialmedias)");
  });

  describe("#create", () => {
    const options = {"contactId":"aasdfasdfasdfadsfadfa","instagramId":"new value","linkedInId":"new value","facebookId":"new value","gitHubId":"new value"};

    beforeEach(async () => {
      socialmediaCreated = await thisService.create(options);
    });

    it("should create a new socialmedia", () => {
      assert.strictEqual(socialmediaCreated.contactId, options.contactId);
assert.strictEqual(socialmediaCreated.instagramId, options.instagramId);
assert.strictEqual(socialmediaCreated.linkedInId, options.linkedInId);
assert.strictEqual(socialmediaCreated.facebookId, options.facebookId);
assert.strictEqual(socialmediaCreated.gitHubId, options.gitHubId);
    });
  });

  describe("#get", () => {
    it("should retrieve a socialmedia by ID", async () => {
      const retrieved = await thisService.get(socialmediaCreated._id);
      assert.strictEqual(retrieved._id, socialmediaCreated._id);
    });
  });

  describe("#update", () => {
    let socialmediaUpdated;
    const options = {"contactId":"345345345345345345345","instagramId":"updated value","linkedInId":"updated value","facebookId":"updated value","gitHubId":"updated value"};

    beforeEach(async () => {
      socialmediaUpdated = await thisService.update(socialmediaCreated._id, options);
    });

    it("should update an existing socialmedia ", async () => {
      assert.strictEqual(socialmediaUpdated.contactId, options.contactId);
assert.strictEqual(socialmediaUpdated.instagramId, options.instagramId);
assert.strictEqual(socialmediaUpdated.linkedInId, options.linkedInId);
assert.strictEqual(socialmediaUpdated.facebookId, options.facebookId);
assert.strictEqual(socialmediaUpdated.gitHubId, options.gitHubId);
    });
  });

  describe("#delete", () => {
  let socialmediaDeleted;
    beforeEach(async () => {
      socialmediaDeleted = await thisService.remove(socialmediaCreated._id);
    });

    it("should delete a socialmedia", async () => {
      assert.strictEqual(socialmediaDeleted._id, socialmediaCreated._id);
    });
  });
});