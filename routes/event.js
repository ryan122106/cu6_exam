/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
const router = express.Router();
const {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// GET /events
router.get("/", async (req, res, user) => {
  try {
    const filters = req.query; // e.g., ?title=Physics&subject=Science
    const user = req.user.id;
    const page = parseInt(req.query.page) || 1; // ✅ define page
    const itemsPerPage = parseInt(req.query.limit) || 2; // ✅ you can change limit here
    const events = await getEvents(filters, page, itemsPerPage);
    res.status(200).json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
});

// GET /events/:id
router.get("/:id", async (req, res) => {
  try {
    const event = await getEvent(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unknown error" });
  }
});

// POST /events
router.post("/", async (req, res) => {
  try {
    const newEvent = await addEvent(req.body);
    res.status(201).json(newEvent);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to create event" });
  }
});

// PUT /events/:id
router.put("/:id", async (req, res) => {
  try {
    const updatedEvent = await updateEvent(req.params.id, req.body);
    if (!updatedEvent)
      return res.status(404).json({ message: "Event not found" });
    res.status(200).json(updatedEvent);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to update event" });
  }
});

// DELETE /events/:id
router.delete("/:id", async (req, res) => {
  try {
    const event = await deleteEvent(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.status(200).json({ message: `Event successfully deleted` });
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to delete event" });
  }
});

module.exports = router;
