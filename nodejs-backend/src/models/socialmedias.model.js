
    module.exports = function (app) {
        const modelName = "socialmedias";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactId: { type: Schema.Types.ObjectId, ref: "contacts", comment: "ContactId, dropdown, false, true, true, true, true, true, true, contacts, contacts, one-to-one, contactName," },
instagramId: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "InstagramId, p, false, true, true, true, true, true, true, , , , ," },
linkedInId: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "LinkedInId, p, false, true, true, true, true, true, true, , , , ," },
facebookId: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "FacebookId, p, false, true, true, true, true, true, true, , , , ," },
gitHubId: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "GitHubId, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true }
          },
          {
            timestamps: true
        });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };