const Booking = require("../models/booking");
const User = require("../models/user");
const Staff = require("../models/staff");
const Cottage = require("../models/cottage");

// OPTIONAL – only if complaint model exists
let Complaint;
try {
  Complaint = require("../models/complaint");
} catch (err) {
  Complaint = null;
}

/* =========================
   DASHBOARD STATS
========================= */
exports.getDashboardStats = async (req, res) => {
  try {
    // BASIC COUNTS (do not change)
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalStaff = await Staff.countDocuments();
    const totalCottages = await Cottage.countDocuments();

    // BOOKING STATUS COUNTS
    const completedBookings = await Booking.countDocuments({
      status: "Completed",
    });
    const cancelledBookings = await Booking.countDocuments({
      status: "Cancelled",
    });
    const pendingBookings = await Booking.countDocuments({
      status: "Pending",
    });

    // TODAY BOOKINGS
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayBookings = await Booking.countDocuments({
      createdAt: { $gte: todayStart },
    });

    // STAFF STATUS
    const activeWorkers = await Staff.countDocuments({ isActive: true });
    const inactiveWorkers = await Staff.countDocuments({ isActive: false });

    // TODAY REVENUE (Completed only)
    const revenueAgg = await Booking.aggregate([
      {
        $match: {
          status: "Completed",
          createdAt: { $gte: todayStart },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$price" },
        },
      },
    ]);

    const todayRevenue = revenueAgg.length ? revenueAgg[0].total : 0;

    // COMPLAINTS (safe)
    const totalComplaints = Complaint
      ? await Complaint.countDocuments()
      : 0;

    const resolvedComplaints = Complaint
      ? await Complaint.countDocuments({ status: "Resolved" })
      : 0;

    res.json({
      totalBookings,
      totalUsers,
      totalStaff,
      totalCottages,

      completedBookings,
      cancelledBookings,
      pendingBookings,
      todayBookings,

      activeWorkers,
      inactiveWorkers,

      todayRevenue,
      totalComplaints,
      resolvedComplaints,
    });
  } catch (err) {
    console.error("Dashboard Error:", err);
    res.status(500).json({ message: "Dashboard fetch failed" });
  }
};

/* =========================
   BOOKINGS
========================= */
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user")
      .populate("cottage")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      status: req.body.status || "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Booking created",
      booking,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

/* =========================
   STAFF
========================= */
exports.addStaff = async (req, res) => {
  try {
    const staff = await Staff.create({
      ...req.body,
      isActive: true,
    });

    res.json({
      success: true,
      message: "Staff added",
      staff,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

/* =========================
   REPORTS (PLACEHOLDER)
========================= */
exports.getReports = async (req, res) => {
  try {
    res.json({
      bookings: [],
      payments: [],
      staff: [],
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch reports" });
  }
};
