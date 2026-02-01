const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const staffRoutes = require("./routes/staffRoutes");
const dutyRoutes = require("./routes/dutyRoutes");
const complaintRoutes = require("./routes/complaintsRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/duties", dutyRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/admin", adminUserRoutes); // ഇതാണ് പ്രധാനമായും നമ്മൾ ഉപയോഗിക്കുന്ന റൂട്ട് ഫയൽ

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected Successfully ✅");

    // ----- Create default staff profile -----
    const Staff = require("./models/staff");

    try {
      const existingStaff = await Staff.findOne({ email: "staff@example.com" });
      if (!existingStaff) {
        const newStaff = new Staff({
          name: "Alice",
          email: "staff@example.com",
          role: "Manager",
          phone: "0000000000",
          permanentAddress: "N/A",
          temporaryAddress: "N/A",
          joinDate: "2024-01-01",
          gender: "N/A",
          dateOfBirth: null,
          age: null,
          bloodGroup: "N/A"
        });

        await newStaff.save();
        console.log("Default staff profile created 👤");
      }
    } catch (err) {
      console.log("Staff creation check skipped:", err.message);
    }
  })
  .catch(err => console.error("MongoDB Connection Error ❌:", err));

// Global Error Handler (optional but good)
app.use((err, req, res, next) => {
  res.status(500).json({ error: "Server error occurred: " + err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});