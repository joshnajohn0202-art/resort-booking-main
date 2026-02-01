const mongoose = require("mongoose");

const cottageSchema = new mongoose.Schema({
  name: String,
  price: Number,
});

module.exports = mongoose.model("Cottage", cottageSchema);
