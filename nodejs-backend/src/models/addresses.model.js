
    module.exports = function (app) {
        const modelName = "addresses";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactId: { type: Schema.Types.ObjectId, ref: "contacts", comment: "ContactId, dropdown, false, true, true, true, true, true, true, contacts, contacts, one-to-one, contactName," },
street1: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Street1, p, false, true, true, true, true, true, true, , , , ," },
street2: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Street2, p, false, true, true, true, true, true, true, , , , ," },
poscode: { type: Number, max: 99999999, comment: "Poscode, p_number, false, true, true, true, true, true, true, , , , ," },
city: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "City, p, false, true, true, true, true, true, true, , , , ," },
state: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "State, p, false, true, true, true, true, true, true, , , , ," },
province: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Province, p, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Country, p, false, true, true, true, true, true, true, , , , ," },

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