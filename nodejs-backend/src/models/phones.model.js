
    module.exports = function (app) {
        const modelName = "phones";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactId: { type: Schema.Types.ObjectId, ref: "contacts", comment: "ContactId, dropdown, false, true, true, true, true, true, true, contacts, contacts, one-to-one, contactName," },
countryCode: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Country Code, p, false, true, true, true, true, true, true, , , , ," },
number: { type: Number, max: 99999999, comment: "Number, p_number, false, true, true, true, true, true, true, , , , ," },
phoneType: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Phone Type, p, false, true, true, true, true, true, true, , , , ," },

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