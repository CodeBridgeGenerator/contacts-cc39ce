
    module.exports = function (app) {
        const modelName = "contacts";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            contactName: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Contact Name, p, false, true, true, true, true, true, true, , , , ," },
title: { type:  String , minLength: 2, maxLength: 999, index: true, trim: true, comment: "Title, p, false, true, true, true, true, true, true, , , , ," },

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