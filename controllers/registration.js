/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const Registration = require("../models/registration");
const Event = require("../models/event");

const getRegistrationsByEvent = async (filters = {}) => {
  const query = {};
  if (filters.event) {
    query.event = filters.event;
  }
  if (filters.name) query.name = { $regex: filters.name, $options: "i" };
  if (filters.email) query.email = { $regex: filters.email, $options: "i" };
  if (filters.phone) query.phone = filters.phone;
  if (filters.registrationDate) {
    query.registrationDate = filters.registrationDate;
  }

  const registrations = await Registration.find(query).populate("event");
  return registrations;
};

// Add a new instructor
const createRegistration = async (data) => {
  const newRegister = new Registration(data);
  await newRegister.save();
  return newRegister;
};

module.exports = {
  getRegistrationsByEvent,
  createRegistration,
};
