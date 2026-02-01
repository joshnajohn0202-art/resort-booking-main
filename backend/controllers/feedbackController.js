const Feedback = require("../models/Feedback");

exports.getFeedback = async (req, res) => {
  const feedback = await Feedback.find();
  res.json(feedback);
};

exports.addFeedback = async (req, res) => {
  const feedback = await Feedback.create(req.body);
  res.json({ message: "Feedback added", feedback });
};
