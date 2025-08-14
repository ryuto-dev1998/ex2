const express = require('express');
const Event = require('../model/event')
// ############################################# //
// ##### Event API Routes Setup #####
// ############################################# //

// Create an Express Router instance to handle event-related routes.
const router = express.Router();

// Route to get all events from the database.
// Handles GET requests to '/api/events/'.
router.route("/")
    .get(async (req, res) => { // Added async
        try {
            const events = await Event.find(); // Added await
            res.json(events);
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to get a specific event by its ID.
// Handles GET requests to '/api/events/:id'.
router.route("/:id")
    .get(async (req, res) => { // Added async
        try {
            const event = await Event.findById(req.params.id); // Added await
            res.json(event);
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to add a new event to the database.
// Handles POST requests to '/api/events/add'.
router.route("/")
    .post(async (req, res) => { // Added async
        // Extract attributes from the request body.
        const title = req.body.title;
        const price = req.body.price;
        const date = req.body.date;

        // Create a new Event object using the extracted data.
        const newEvent = new Event({
            title,
            price,
            date
        });

        try {
            await newEvent.save(); // Added await
            res.json("Event added!");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to update an existing event by its ID.
// Handles PUT requests to '/api/events/update/:id'.
router.route("/:id")
    .put(async (req, res) => { // Added async
        try {
            const event = await Event.findById(req.params.id); // Added await
            if (!event) {
                return res.status(404).json("Error: Event not found");
            }

            // Update the event's attributes with data from the request body.
            event.title = req.body.title;
                event.price = req.body.price;
                event.date = req.body.date;

            await event.save(); // Added await
            res.json("Event updated!");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

// Route to delete a event by its ID.
// Handles DELETE requests to '/api/events/delete/:id'.
router.route("/:id")
    .delete(async (req, res) => { // Added async
        try {
            const deletedEvent = await Event.findByIdAndDelete(req.params.id); // Added await
            if (!deletedEvent) {
                return res.status(404).json("Error: Event not found");
            }
            res.json("Event deleted.");
        } catch (err) {
            res.status(400).json("Error: " + err);
        }
    });

module.exports = router