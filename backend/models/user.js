const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    isBlocked: {
      type: Boolean,
      default: false
    },
    role: {
      type: String,
      enum: ["admin", "staff", "visitor"],
      default: "visitor"
    },
    resetToken: String,
    resetTokenExpiry: Date
  },
  { timestamps: true }
);

// 🔥 OverwriteModelError FIX
module.exports = mongoose.models.User || mongoose.model("User", userSchema);
