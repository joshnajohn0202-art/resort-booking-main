const express = require("express");
const router = express.Router();
const { getFeedback, addFeedback } = require("../controllers/feedbackController");

router.get("/", getFeedback);
router.post("/", addFeedback);

module.exports = router;
