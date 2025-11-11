const assert = require("assert");
const app = require("../../src/app");

describe("emails service", () => {
  let thisService;
  let emailCreated;

  beforeEach(async () => {
    thisService = await app.service("emails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (emails)");
  });

  describe("#create", () => {
    const options = {"contactId":"aasdfasdfasdfadsfadfa","emailId":"new value","emailType":"new value"};

    beforeEach(async () => {
      emailCreated = await thisService.create(options);
    });

    it("should create a new email", () => {
      assert.strictEqual(emailCreated.contactId, options.contactId);
assert.strictEqual(emailCreated.emailId, options.emailId);
assert.strictEqual(emailCreated.emailType, options.emailType);
    });
  });

  describe("#get", () => {
    it("should retrieve a email by ID", async () => {
      const retrieved = await thisService.get(emailCreated._id);
      assert.strictEqual(retrieved._id, emailCreated._id);
    });
  });

  describe("#update", () => {
    let emailUpdated;
    const options = {"contactId":"345345345345345345345","emailId":"updated value","emailType":"updated value"};

    beforeEach(async () => {
      emailUpdated = await thisService.update(emailCreated._id, options);
    });

    it("should update an existing email ", async () => {
      assert.strictEqual(emailUpdated.contactId, options.contactId);
assert.strictEqual(emailUpdated.emailId, options.emailId);
assert.strictEqual(emailUpdated.emailType, options.emailType);
    });
  });

  describe("#delete", () => {
  let emailDeleted;
    beforeEach(async () => {
      emailDeleted = await thisService.remove(emailCreated._id);
    });

    it("should delete a email", async () => {
      assert.strictEqual(emailDeleted._id, emailCreated._id);
    });
  });
});