
    module.exports = function (app) {
        const modelName = "contactpositions";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactId: { type: Schema.Types.ObjectId, ref: "contacts", comment: "ContactId, dropdown, false, true, true, true, true, true, true, contacts, contacts, one-to-one, contactName," },
company: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Company, p, false, true, true, true, true, true, true, , , , ," },
position: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Position, p, false, true, true, true, true, true, true, , , , ," },
startDate: { type: Date, comment: "StartDate, p_date, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , maxLength: 150, index: true, trim: true, comment: "Status, p, false, true, true, true, true, true, true, , , , ," },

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