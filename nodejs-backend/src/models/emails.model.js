
    module.exports = function (app) {
        const modelName = "emails";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactId: { type: Schema.Types.ObjectId, ref: "contacts", comment: "ContactId, dropdown, false, true, true, true, true, true, true, contacts, contacts, one-to-one, contactName," },
emailId: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Email Id, p, false, true, true, true, true, true, true, , , , ," },
emailType: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Email Type, p, false, true, true, true, true, true, true, , , , ," },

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