const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const { createSubmission, getSubmissions,deleteSubmission } = require("../controllers/submission.controller");

router.post("/emailqueri", upload.single("file"), createSubmission);
router.get("/emailqueri", getSubmissions);
router.delete("/emailqueri/:id", deleteSubmission);

module.exports = router;