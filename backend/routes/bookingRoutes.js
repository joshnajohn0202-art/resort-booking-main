const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");

/* BOOKINGS */
router.get("/", admin.getBookings);
router.post("/", admin.createBooking);

module.exports = router;
