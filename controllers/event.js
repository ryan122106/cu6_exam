/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const Event = require("../models/event");
const Organizer = require("../models/organizer");

const getEvents = async (filters = {}, page = 1, itemsPerPage = 3) => {
  // ← add filters parameter
  const query = {};

  if (filters.title) {
    query.title = { $regex: filters.title, $options: "i" };
  }

  if (filters.organizer) {
    query.organizer = filters.organizer;
  }

  if (filters.date) {
    query.date = filters.date;
  }

  if (filters.location) {
    query.location = { $regex: filters.location, $options: "i" };
  }

  if (filters.category) {
    query.category = { $regex: filters.category, $options: "i" };
  }

  if (filters.description) {
    query.description = { $regex: filters.description, $options: "i" };
  }

  const total = await Event.countDocuments(query);
  const events = await Event.find(query)
    .populate("organizer")
    .limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage)
    .sort({ _id: -1 });

  return { events, total };
};

const getEvent = async (id) => {
  return await Event.findById(id).populate("organizer");
};

const addEvent = async (data) => {
  const newEvent = new Event(data);
  await newEvent.save();
  // Increment eventsTaught in instructor
  //   //$inc is a MongoDB operator that means “increase this number by a specific amount”.
  //   await Instructor.findByIdAndUpdate(data.instructor, {
  //     $inc: { eventsTaught: 1 },
  //   }); // optional
  return newEvent;
};

const updateEvent = async (id, data) => {
  return await Event.findByIdAndUpdate(id, data, { new: true });
};

const deleteEvent = async (id) => {
  const event = await Event.findByIdAndDelete(id);
  //   if (course) {
  //     await Instructor.findByIdAndUpdate(course.instructor, {
  //       $inc: { coursesTaught: -1 },
  //     });// optional
  //   }
  return event;
};

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
