const mongoose = require('mongoose');
// ############################################# //
// ##### Event Model Setup #####
// ############################################# //

// Define Mongoose Schema Class
const Schema = mongoose.Schema;

// Create a Schema object for the Event model
// This schema defines the structure of event documents in the MongoDB collection.
const eventSchema = new Schema({
    title: { type: String, required: true  },
    price: { type: Number, required: true  },
    date: { type: String, required: true  }
});

// Create a Mongoose model from the eventSchema.
// This model provides an interface to interact with the 'events' collection in MongoDB.
// Mongoose automatically pluralizes "Event" to "events" for the collection name.
const Event = mongoose.model("Event", eventSchema);

module.exports = Event