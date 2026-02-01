const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const admin = require("../controllers/adminController");

// router.use(authMiddleware);

/* Dashboard */
router.get("/dashboard", admin.getDashboardStats);

/* Bookings */
router.get("/", admin.getBookings);      // ✅ FIX
router.post("/", admin.createBooking);   // ✅ FIX

/* Staff */
router.post("/staff", admin.addStaff);

/* Reports */
router.get("/reports", admin.getReports);

module.exports = router;
