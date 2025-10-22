/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

const Organizer = require("../models/organizer");
const Event = require("../models/event");

// Get all organiers
const getOrganizers = async (filters = {}, page = 1, itemsPerPage = 5) => {
  const query = {};

  
  if (filters.name) query.name = { $regex: filters.name, $options: "i" };
  if (filters.bio) query.bio = { $regex: filters.bio, $options: "i" };
  if (filters.contact) query.contact = filters.contact;

  page = parseInt(page) || 1;
  itemsPerPage = parseInt(itemsPerPage) || 5;

  const total = await Organizer.countDocuments(query);
  const organizers = await Organizer.find(query)
    .limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage)
    .sort({ _id: -1 });

  return { organizers, total };
};

// Get a single organizer by ID
const getOrganizer = async (id) => {
  return await Organizer.findById(id);
};

// Add a new instructor
const addOrganizer = async (data) => {
  const newOrganizer = new Organizer(data);
  await newOrganizer.save();
  return newOrganizer;
};

// Update an instructor by ID
const updateOrganizer = async (id, data) => {
  return await Organizer.findByIdAndUpdate(id, data, { new: true });
};

// Delete an instructor by ID
// Optionally, delete all their courses as well
const deleteOrganizer = async (id) => {
  const organizer = await Organizer.findByIdAndDelete(id);
  //   if (instructor) {
  //     // Remove all courses taught by this instructor
  //     await Course.deleteMany({ instructor: id });
  //   }
  return organizer;
};

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
