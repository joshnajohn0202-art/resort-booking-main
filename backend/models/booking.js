const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    // Ninte existing fields
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Cottage", required: true },

    checkIn: {
      type: Date,
      required: true,
    },

    checkOut: {
      type: Date,
      required: true,
    },

    // Report-il total price kaanikkan ithu koodi add cheyyuka
    totalPrice: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"], // Ninte existing logic
      default: "Pending",
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);