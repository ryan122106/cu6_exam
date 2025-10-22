/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/
const express = require("express");
const router = express.Router();

// instruction: import the book model
const {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");
router.get("/", async (req, res) => {
  try {
    const filters = req.query; // e.g., ?title=
    const page = parseInt(req.query.page) || 1; // ✅ define page
    const itemsPerPage = parseInt(req.query.limit) || 3; // ✅ you can change limit here
    const organizers = await getOrganizers(filters, page, itemsPerPage);
    res.status(200).json(organizers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
});

// instruction: setup GET /:id: Get a specific organizer  by its _id

router.get("/:id", async (req, res) => {
  try {
    const organizer = await getOrganizer(req.params.id);
    if (!organizer)
      return res.status(404).json({ message: "Instructor not found" });
    res.status(200).json(organizer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
});

// instruction: setup POST /: Add a new organizer
router.post("/", async (req, res) => {
  try {
    const newOrganizer = await addOrganizer(req.body);
    res.status(201).json(newOrganizer);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to create organizer" });
  }
});

// instruction: setup PUT /:id: Update a organizer by its _id

router.put("/:id", async (req, res) => {
  try {
    const updatedOrganizer = await updateOrganizer(req.params.id, req.body);
    if (!updatedOrganizer)
      return res.status(404).json({ message: "Organizer not found" });
    res.status(200).json(updatedInstructor);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to update organizer" });
  }
});

// instruction: setup DELETE /:id: Delete a organizer by its _id

router.delete("/:id", async (req, res) => {
  try {
    const organizer = await deleteOrganizer(req.params.id);
    if (!organizer)
      return res.status(404).json({ message: "Organizer not found" });
    res.status(200).json({ message: `Organizer successfully deleted` });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to delete organizer" });
  }
});

module.exports = router;
