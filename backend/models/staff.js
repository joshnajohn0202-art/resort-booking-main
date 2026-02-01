const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  permanentAddress: { type: String, required: true },
  temporaryAddress: { type: String, default: "" }, // optional
  joinDate: { type: String, required: true }, // YYYY-MM-DD
   // 🔽 NEW FIELDS
  gender: {
    type: String,
    default: "N/A"
  },
  dateOfBirth: {
    type: Date,
    default: null
  },
  age: {
    type: Number,
    default: null
  },
  bloodGroup: {
    type: String,
    default: "N/A"
  }

}, { timestamps: true });

module.exports = mongoose.model("Staff", staffSchema);
