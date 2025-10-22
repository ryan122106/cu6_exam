/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
const router = express.Router();

// instruction: import the book model
const { getRegistrationsByEvent, createRegistration } = require("../controllers/registration");

router.get("/", async (req, res) => {
  try {
    const filters = req.query; 
    const registration = await getRegistrationsByEvent(filters);
    res.status(200).json(registration);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Event not found" });
  }
});

router.post("/register", async (req, res) => {
  try {
    const newRegister = await createRegistration(req.body);
    res.status(201).json(newRegister);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Failed to register" });
  }
});



module.exports = router;
