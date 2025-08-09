const mongoose = require("mongoose");

// Define the schema
const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String, // corrected typo "tyep"
    required: true,
  },
  phoneNo: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  date: {
    type: Date, // <-- Added this field
    required: true, // <-- Make it required if necessary
  },
});

// Create model (correct model name and variable)
const Reminder = mongoose.model("Reminder", schema);

// Export the model
module.exports = Reminder;
