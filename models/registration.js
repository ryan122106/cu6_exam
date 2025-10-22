/*
    instruction: setup the registration schema according to the following requirements:
    - event: (ObjectId, ref: 'Event', required)
    - name: (String, required)
    - email: (String, required)
    - phone: (String, required)
    - registrationDate: (Date, default: Date.now)
*/

const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const registrationSchema = new Schema({
  event: { type: Schema.Types.ObjectId, ref: "Event", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  registrationDate: { type: Date, default: Date.now },
});

const Registration = model("Registration", registrationSchema);
module.exports = Registration;
