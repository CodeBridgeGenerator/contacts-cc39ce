
const contacts = require("./contacts/contacts.service.js");
const contactpositions = require("./contactpositions/contactpositions.service.js");
const phones = require("./phones/phones.service.js");
const addresses = require("./addresses/addresses.service.js");
const emails = require("./emails/emails.service.js");
const socialmedias = require("./socialmedias/socialmedias.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
    
  app.configure(contacts);
  app.configure(contactpositions);
  app.configure(phones);
  app.configure(addresses);
  app.configure(emails);
  app.configure(socialmedias);
    // ~cb-add-configure-service-name~
};
